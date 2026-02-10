import "dotenv/config";
import cors from "cors";
import express from "express";
import { createClient } from "@supabase/supabase-js";

const app = express();
const port = process.env.PORT || 8787;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey && supabaseServiceRoleKey);

const supabaseAuth = supabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

const supabaseAdmin = supabaseConfigured
  ? createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

app.use(cors());
app.use(express.json());

const STATUS_VALUES = ["available", "reserved", "sold"];

function ensureSupabase(res) {
  if (!supabaseConfigured) {
    res.status(500).json({
      error: "Supabase is not configured. Set SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY.",
    });
    return false;
  }
  return true;
}

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "plotsync-api",
    supabaseConfigured,
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/auth/register", async (req, res) => {
  if (!ensureSupabase(res)) return;

  const { name, email, password, company, phone } = req.body ?? {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email, and password are required" });
  }

  const normalizedEmail = String(email).trim().toLowerCase();

  const { data, error } = await supabaseAuth.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      data: {
        name,
        company: company ?? "",
        phone: phone ?? "",
      },
    },
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }
  if (!data.user) {
    return res.status(500).json({ error: "user creation failed" });
  }

  const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
    id: data.user.id,
    name,
    company: company ?? "",
    phone: phone ?? "",
  });

  if (profileError) {
    return res.status(500).json({ error: profileError.message });
  }

  return res.status(201).json({
    token: data.session?.access_token ?? null,
    user: {
      id: data.user.id,
      email: data.user.email,
      name,
      company: company ?? "",
      phone: phone ?? "",
    },
  });
});

app.post("/api/auth/login", async (req, res) => {
  if (!ensureSupabase(res)) return;

  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const { data, error } = await supabaseAuth.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });

  if (error || !data.user) {
    return res.status(401).json({ error: error?.message ?? "invalid credentials" });
  }

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("name, company, phone, role")
    .eq("id", data.user.id)
    .maybeSingle();

  return res.json({
    token: data.session?.access_token ?? null,
    user: {
      id: data.user.id,
      email: data.user.email,
      name: profile?.name ?? "",
      company: profile?.company ?? "",
      phone: profile?.phone ?? "",
      role: profile?.role ?? "viewer",
    },
  });
});

app.get("/api/v1/plots", async (req, res) => {
  if (!ensureSupabase(res)) return;

  const status = req.query.status ? String(req.query.status) : null;
  if (status && !STATUS_VALUES.includes(status)) {
    return res.status(400).json({ error: "status must be one of available|reserved|sold" });
  }

  let query = supabaseAdmin
    .from("plots")
    .select("id, facing, area_sq_ft, status, price, zone, updated_at", { count: "exact" })
    .order("id", { ascending: true });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, count, error } = await query;
  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.json({
    total: count ?? data.length,
    data: data.map((plot) => ({
      id: plot.id,
      facing: plot.facing,
      areaSqFt: plot.area_sq_ft,
      status: plot.status,
      price: Number(plot.price),
      zone: plot.zone,
      updatedAt: plot.updated_at,
    })),
  });
});

app.get("/api/plots/availability", async (_req, res) => {
  if (!ensureSupabase(res)) return;

  const { data, error } = await supabaseAdmin.from("plots").select("id").eq("status", "available");
  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.json({
    status: "available",
    count: data.length,
    plotIds: data.map((plot) => plot.id),
  });
});

app.post("/api/v1/visits/verify", async (req, res) => {
  if (!ensureSupabase(res)) return;

  const { plotId, agentId, verified } = req.body ?? {};
  if (!plotId || !agentId || typeof verified !== "boolean") {
    return res.status(400).json({ error: "plotId, agentId and verified(boolean) are required" });
  }

  const { data, error } = await supabaseAdmin
    .from("visits")
    .insert({
      plot_id: plotId,
      agent_id: agentId,
      verified,
      verified_at: new Date().toISOString(),
    })
    .select("id, plot_id, agent_id, verified, verified_at")
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(201).json({
    id: data.id,
    plotId: data.plot_id,
    agentId: data.agent_id,
    verified: data.verified,
    verifiedAt: data.verified_at,
  });
});

app.patch("/api/v1/plots/:id/status", async (req, res) => {
  if (!ensureSupabase(res)) return;

  const { id } = req.params;
  const { status } = req.body ?? {};
  if (!status || !STATUS_VALUES.includes(status)) {
    return res.status(400).json({ error: "status must be one of available|reserved|sold" });
  }

  const { data, error } = await supabaseAdmin
    .from("plots")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id, facing, area_sq_ft, status, price, zone, updated_at")
    .maybeSingle();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  if (!data) {
    return res.status(404).json({ error: "plot not found" });
  }

  return res.json({
    id: data.id,
    facing: data.facing,
    areaSqFt: data.area_sq_ft,
    status: data.status,
    price: Number(data.price),
    zone: data.zone,
    updatedAt: data.updated_at,
  });
});

app.get("/api/v1/analytics/heatmap", async (_req, res) => {
  if (!ensureSupabase(res)) return;

  const { data, error } = await supabaseAdmin.from("plots").select("zone, status");
  if (error) {
    return res.status(500).json({ error: error.message });
  }

  const zoneMap = new Map();
  for (const row of data) {
    const zone = row.zone || "Unknown";
    const prev = zoneMap.get(zone) ?? { total: 0, sold: 0, reserved: 0 };
    prev.total += 1;
    if (row.status === "sold") prev.sold += 1;
    if (row.status === "reserved") prev.reserved += 1;
    zoneMap.set(zone, prev);
  }

  const result = Array.from(zoneMap.entries()).map(([cluster, stats]) => {
    const demandScore = Math.min(100, Math.round(((stats.sold * 2 + stats.reserved) / stats.total) * 100));
    return { cluster, demandScore };
  });

  return res.json({
    generatedAt: new Date().toISOString(),
    data: result,
  });
});

app.use((_req, res) => {
  res.status(404).json({ error: "route not found" });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`PlotSync API running on http://localhost:${port}`);
});

import { createBrowserRouter, redirect } from 'react-router';
import { DeveloperInsightsPage } from './pages/developer-insights-page';
import { Home2Page } from './pages/home-2-page';
import { KnowledgePage } from './pages/knowledge-page';
import { PlatformPage } from './pages/platform-page';
import { FeaturesPage } from './pages/features-page';
import { LoginPage } from './pages/login-page';
import { DevelopersPage } from './pages/developers-page';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home2Page,
  },
  {
    path: '/home-2',
    loader: () => redirect('/'),
  },
  {
    path: '/developers',
    Component: DevelopersPage,
  },
  {
    path: '/knowledge',
    Component: KnowledgePage,
  },
  {
    path: '/platform',
    Component: PlatformPage,
  },
  {
    path: '/features',
    Component: FeaturesPage,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '*',
    loader: () => redirect('/'),
  },
]);
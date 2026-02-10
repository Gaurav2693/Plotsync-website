import Wireframe from '../../imports/Wireframe1-4-2347';
import { GlobalNavbar } from '../components/global-navbar';

export function Home2Page() {
  return (
    <div className="min-h-screen bg-[#0B1F2A]">
      <GlobalNavbar />
      <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Wireframe />
      </div>
    </div>
  );
}
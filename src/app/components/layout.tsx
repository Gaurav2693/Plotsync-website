import { ReactNode } from 'react';
import { GlobalNavbar } from './global-navbar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <GlobalNavbar />
      <div className="pt-[72px]">
        {children}
      </div>
    </>
  );
}

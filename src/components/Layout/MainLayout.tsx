import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

const MainLayout = ({
  children,
  title,
  subtitle,
  showRefresh,
  onRefresh,
}: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 ml-16 md:ml-60 transition-all duration-300">
        <Header
          title={title}
          subtitle={subtitle}
          showRefresh={showRefresh}
          onRefresh={onRefresh}
        />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;

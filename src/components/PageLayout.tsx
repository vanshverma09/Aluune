import { ReactNode } from 'react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export function PageLayout({
  children,
  showAnnouncement = true,
}: {
  children: ReactNode;
  showAnnouncement?: boolean;
}) {
  return (
    <div className="min-h-screen">
      {showAnnouncement && <AnnouncementBar />}
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

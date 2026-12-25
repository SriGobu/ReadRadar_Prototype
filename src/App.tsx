import { AppProvider, useApp } from '@/state/AppContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { ToastContainer } from '@/components/common/Toast';
import { AddSourceModal } from '@/components/sources/AddSourceModal';
import { ShareModal } from '@/components/common/ShareModal';
import PrototypeNotice from '@/components/PrototypeNotice';
import { HomePage } from '@/pages/HomePage';
import { ReaderPage } from '@/pages/ReaderPage';
import { FollowingPage } from '@/pages/FollowingPage';
import { SavedPage } from '@/pages/SavedPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { DigestPage } from '@/pages/DigestPage';
import { DiscoverPage } from '@/pages/DiscoverPage';
import { SearchPage } from '@/pages/SearchPage';
import { SettingsPage } from '@/pages/SettingsPage';

function AppContent() {
  const { currentPage, shareArticle, setShareArticle } = useApp();

  if (currentPage === 'reader') {
    return (
      <>
        <ReaderPage />
        <ShareModal article={shareArticle} onClose={() => setShareArticle(null)} />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-ink-50 dark:bg-ink-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'digest' && <DigestPage />}
          {currentPage === 'discover' && <DiscoverPage />}
          {currentPage === 'following' && <FollowingPage />}
          {currentPage === 'saved' && <SavedPage />}
          {currentPage === 'notifications' && <NotificationsPage />}
          {currentPage === 'search' && <SearchPage />}
          {currentPage === 'settings' && <SettingsPage />}
        </main>
      </div>
      <MobileNavigation />
      <AddSourceModal />
      <ShareModal article={shareArticle} onClose={() => setShareArticle(null)} />
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
      <PrototypeNotice />
    </AppProvider>
  );
}

export default App;

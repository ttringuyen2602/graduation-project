import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import AboutPage from '@/pages/About';
import ContactPage from '@/pages/Contact';
import Home from '@/pages/Home';
import MenuPage from '@/pages/Menu';
import NewsPage from '@/pages/News';
import { TooltipProvider } from '@/shadcn/components/ui/tooltip.tsx';
import PATHNAMES from '@/util/pathnames.ts';

import './App.css';
import './config/customStringPrototype.ts';
import NewsDetailPage from './pages/News/NewsDetailPage.tsx';
import { ChatLauncher } from '@/components/MenuRecommendationChat/ChatLauncher.tsx';
import { MenuRecommendationChat } from '@/components/MenuRecommendationChat/MenuRecommendationChat.tsx';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TooltipProvider>
          <div className="bg-[#fafafa] min-h-lvh">
            <Header />
            <Routes>
              <Route path={PATHNAMES.MENU} element={<MenuPage />} />
              <Route path={PATHNAMES.NEWS} element={<NewsPage />} />
              <Route
                path={`${PATHNAMES.NEWS}/:newsId`}
                element={<NewsDetailPage />}
              />
              <Route path={PATHNAMES.ABOUT} element={<AboutPage />} />
              <Route path={PATHNAMES.CONTACT} element={<ContactPage />} />
              <Route path={PATHNAMES.HOME} element={<Home />} />

              <Route
                path="*"
                element={<Navigate to={PATHNAMES.HOME} replace />}
              />
            </Routes>
            <MenuRecommendationChat />
            <Footer />
          </div>
        </TooltipProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

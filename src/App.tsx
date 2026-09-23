import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BagProvider } from './context/BagContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <BagProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-[#101110] text-[#F3EDE2] font-sans selection:bg-[#DDBA87]/30 selection:text-[#F3EDE2]">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <BagDrawer />
        </div>
      </BrowserRouter>
    </BagProvider>
  );
};

export default App;

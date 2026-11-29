import { useState } from 'react';
import { WORKS_DATA } from './data/archiveData';
import type { AppPage, DetailSelection } from './types/archive';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { WorkDetailPage } from './components/WorkDetailPage';
import { SourcesPage } from './components/SourcesPage';
import { AboutPage } from './components/AboutPage';
import { GeminiQAPage } from './components/GeminiQAPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [detailSelection, setDetailSelection] = useState<DetailSelection>({
    kind: 'work',
    id: WORKS_DATA[0].id,
  });

  // Catalog state
  const [activeGroup, setActiveGroup] = useState<'works' | 'heritage'>('works');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [selectedPeriod, setSelectedPeriod] = useState('Tất cả');
  const [selectedAuthor, setSelectedAuthor] = useState('Tất cả');
  const [selectedRegion, setSelectedRegion] = useState('Tất cả');

  // Gemini focus state
  const [focusRecord, setFocusRecord] = useState<{
    kind: 'work' | 'heritage';
    id: string;
    label: string;
  } | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    scrollToTop();
  };

  const handleSelectRecord = (selection: DetailSelection) => {
    setDetailSelection(selection);
    setCurrentPage('detail');
    scrollToTop();
  };

  const handleQuickSearch = (
    query: string,
    category?: string,
    tab?: 'works' | 'heritage'
  ) => {
    setSearchQuery(query);
    setActiveGroup(tab ?? 'works');
    setSelectedCategory(category ?? 'Tất cả');
    setSelectedPeriod('Tất cả');
    setSelectedAuthor('Tất cả');
    setSelectedRegion('Tất cả');
    setCurrentPage('catalog');
    scrollToTop();
  };

  const handleAskGeminiAboutRecord = (focus: {
    kind: 'work' | 'heritage';
    id: string;
    label: string;
  }) => {
    setFocusRecord(focus);
    setCurrentPage('qa');
    scrollToTop();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE] text-[#2C1C10]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectRecord={handleSelectRecord}
            onQuickSearch={handleQuickSearch}
          />
        )}

        {currentPage === 'catalog' && (
          <CatalogPage
            activeGroup={activeGroup}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedPeriod={selectedPeriod}
            selectedAuthor={selectedAuthor}
            selectedRegion={selectedRegion}
            onGroupChange={setActiveGroup}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onPeriodChange={setSelectedPeriod}
            onAuthorChange={setSelectedAuthor}
            onRegionChange={setSelectedRegion}
            onSelectRecord={handleSelectRecord}
          />
        )}

        {currentPage === 'detail' && (
          <WorkDetailPage
            selection={detailSelection}
            onBack={() => handleNavigate('catalog')}
            onAskGeminiAboutRecord={handleAskGeminiAboutRecord}
          />
        )}

        {currentPage === 'qa' && (
          <GeminiQAPage
            focusRecord={focusRecord}
            onChangeFocusRecord={setFocusRecord}
            onSelectRecord={handleSelectRecord}
          />
        )}

        {currentPage === 'sources' && (
          <SourcesPage onSelectRecord={handleSelectRecord} />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

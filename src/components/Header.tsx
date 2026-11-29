import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppPage } from '../types/archive';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'catalog', label: 'Kho tàng' },
  { id: 'sources', label: 'Nguồn tư liệu' },
  { id: 'about', label: 'Giới thiệu' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: AppPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6C7B2] bg-[#FAF6EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer font-serif text-xl font-bold tracking-tight text-[#3B2616] whitespace-nowrap shrink-0 transition-colors hover:text-[#7A271A]"
        >
          Thư Viện Xưa
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id || (currentPage === 'detail' && item.id === 'catalog');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#7A271A] text-[#2C1C10]'
                    : 'border-transparent text-[#6E5641] hover:border-[#C4B299] hover:text-[#2C1C10]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('qa')}
            className={`hidden md:inline-flex cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPage === 'qa'
                ? 'bg-[#3B2616] text-[#FAF6EE]'
                : 'bg-[#7A271A] text-[#FAF6EE] hover:bg-[#5E1D13]'
            }`}
          >
            Trợ lý Thư Viện Xưa
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D6C7B2] text-[#3B2616] md:hidden"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#D6C7B2] bg-[#FAF6EE] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu di động">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.id || (currentPage === 'detail' && item.id === 'catalog');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-[#EFE8DA] text-[#7A271A]'
                      : 'text-[#3B2616] hover:bg-[#EFE8DA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('qa')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#7A271A] px-4 text-sm font-medium text-[#FAF6EE]"
            >
              Trợ lý Thư Viện Xưa
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

import { useMemo } from 'react';
import { Search, X } from 'lucide-react';
import {
  HERITAGE_DATA,
  HERITAGE_REGIONS,
  WORK_AUTHORS,
  WORK_CATEGORIES,
  WORK_PERIODS,
  WORKS_DATA,
} from '../data/archiveData';
import type { DetailSelection } from '../types/archive';
import { ArchiveMediaFrame } from './WorkVisual';

interface CatalogPageProps {
  activeGroup: 'works' | 'heritage';
  searchQuery: string;
  selectedCategory: string;
  selectedPeriod: string;
  selectedAuthor: string;
  selectedRegion: string;
  onGroupChange: (group: 'works' | 'heritage') => void;
  onSearchChange: (value: string) => void;
  onCategoryChange: (cat: string) => void;
  onPeriodChange: (period: string) => void;
  onAuthorChange: (author: string) => void;
  onRegionChange: (region: string) => void;
  onSelectRecord: (selection: DetailSelection) => void;
}

export function CatalogPage({
  activeGroup,
  searchQuery,
  selectedCategory,
  selectedPeriod,
  selectedAuthor,
  selectedRegion,
  onGroupChange,
  onSearchChange,
  onCategoryChange,
  onPeriodChange,
  onAuthorChange,
  onRegionChange,
  onSelectRecord,
}: CatalogPageProps) {
  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKS_DATA.filter((work) => {
      if (selectedCategory !== 'Tất cả' && work.category !== selectedCategory) return false;
      if (selectedPeriod !== 'Tất cả' && work.period !== selectedPeriod) return false;
      if (selectedAuthor !== 'Tất cả' && work.author !== selectedAuthor) return false;
      if (!q) return true;
      const hay = `${work.title} ${work.author} ${work.category} ${work.period} ${work.id}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, selectedCategory, selectedPeriod, selectedAuthor]);

  const filteredHeritage = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HERITAGE_DATA.filter((item) => {
      if (selectedRegion !== 'Tất cả' && item.cultural_region !== selectedRegion) return false;
      if (!q) return true;
      const hay = `${item.heritage_name} ${item.local_name} ${item.community} ${item.location_current} ${item.id}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, selectedRegion]);

  const handleReset = () => {
    onSearchChange('');
    onCategoryChange('Tất cả');
    onPeriodChange('Tất cả');
    onAuthorChange('Tất cả');
    onRegionChange('Tất cả');
  };

  const hasFilters =
    searchQuery.trim() !== '' ||
    (activeGroup === 'works'
      ? selectedCategory !== 'Tất cả' ||
        selectedPeriod !== 'Tất cả' ||
        selectedAuthor !== 'Tất cả'
      : selectedRegion !== 'Tất cả');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="border-b border-[#D6C7B2] pb-6">
        <p className="text-sm font-medium text-[#7A271A]">Kho dữ liệu số đã xác minh</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#2C1C10]">
          Kho tàng tác phẩm & Hồ sơ di sản
        </h1>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#5C4633]">
          Tra cứu riêng biệt hai nhóm dữ liệu: Tác phẩm văn học – sách cổ và Hồ sơ di sản văn hóa
          phi vật thể. Mọi bản ghi đều có nguồn tham khảo và phạm vi công bố rõ ràng.
        </p>

        {/* Segmented Group Switch: Nhóm A vs Nhóm B */}
        <div
          className="mt-6 inline-flex rounded-md border border-[#C4B299] bg-[#EFE8DA] p-1"
          role="tablist"
          aria-label="Chọn nhóm dữ liệu"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'works'}
            onClick={() => onGroupChange('works')}
            className={`cursor-pointer rounded px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeGroup === 'works'
                ? 'bg-[#3B2616] text-[#FAF6EE]'
                : 'text-[#5C4633] hover:text-[#2C1C10]'
            }`}
          >
            Nhóm A: Tác phẩm ({WORKS_DATA.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === 'heritage'}
            onClick={() => onGroupChange('heritage')}
            className={`cursor-pointer rounded px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeGroup === 'heritage'
                ? 'bg-[#3B2616] text-[#FAF6EE]'
                : 'text-[#5C4633] hover:text-[#2C1C10]'
            }`}
          >
            Nhóm B: Hồ sơ di sản ({HERITAGE_DATA.length})
          </button>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="mt-6 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C735B]"
            aria-hidden="true"
          />
          <label htmlFor="catalog-search" className="sr-only">
            Tìm kiếm theo tên
          </label>
          <input
            id="catalog-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              activeGroup === 'works'
                ? 'Tìm kiếm theo tên tác phẩm, tác giả hoặc mã bản ghi (VD: TP-001)...'
                : 'Tìm kiếm theo tên di sản, tên địa phương, cộng đồng hoặc mã (VD: DS-001)...'
            }
            className="h-11 w-full rounded-md border border-[#C4B299] bg-white pr-10 pl-10 text-sm text-[#2C1C10] placeholder:text-[#8C735B] focus:border-[#7A271A] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa từ khóa"
              className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#5C4633] hover:bg-[#EFE8DA]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {activeGroup === 'works' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="filter-category" className="block text-xs font-medium text-[#5C4633]">
                Thể loại
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-[#C4B299] bg-white px-3 text-sm text-[#2C1C10] focus:border-[#7A271A] focus:outline-none"
              >
                <option value="Tất cả">Tất cả thể loại</option>
                {WORK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-period" className="block text-xs font-medium text-[#5C4633]">
                Thời kỳ
              </label>
              <select
                id="filter-period"
                value={selectedPeriod}
                onChange={(e) => onPeriodChange(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-[#C4B299] bg-white px-3 text-sm text-[#2C1C10] focus:border-[#7A271A] focus:outline-none"
              >
                <option value="Tất cả">Tất cả thời kỳ</option>
                {WORK_PERIODS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-author" className="block text-xs font-medium text-[#5C4633]">
                Tác giả / Người biên soạn
              </label>
              <select
                id="filter-author"
                value={selectedAuthor}
                onChange={(e) => onAuthorChange(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-[#C4B299] bg-white px-3 text-sm text-[#2C1C10] focus:border-[#7A271A] focus:outline-none"
              >
                <option value="Tất cả">Tất cả tác giả</option>
                {WORK_AUTHORS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="filter-region" className="block text-xs font-medium text-[#5C4633]">
                Vùng văn hóa
              </label>
              <select
                id="filter-region"
                value={selectedRegion}
                onChange={(e) => onRegionChange(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-[#C4B299] bg-white px-3 text-sm text-[#2C1C10] focus:border-[#7A271A] focus:outline-none"
              >
                <option value="Tất cả">Tất cả vùng văn hóa</option>
                {HERITAGE_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-b border-[#D6C7B2] pb-3 text-xs text-[#5C4633]">
          <p className="tabular-nums">
            {activeGroup === 'works'
              ? `Hiển thị ${filteredWorks.length} / ${WORKS_DATA.length} tác phẩm`
              : `Hiển thị ${filteredHeritage.length} / ${HERITAGE_DATA.length} hồ sơ di sản xác thực`}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer font-medium text-[#7A271A] hover:underline"
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {activeGroup === 'works' ? (
        filteredWorks.length === 0 ? (
          <div className="mt-8 border border-[#D6C7B2] bg-[#EFE8DA] p-10 text-center">
            <p className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Chưa tìm thấy tác phẩm phù hợp
            </p>
            <p className="mt-2 text-sm text-[#5C4633]">
              Thử thay đổi từ khóa hoặc đặt lại bộ lọc để xem các tác phẩm đã được biên mục.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-md bg-[#3B2616] px-5 text-sm font-medium text-[#FAF6EE]"
            >
              Xem toàn bộ tác phẩm
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((work) => (
              <article key={work.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectRecord({ kind: 'work', id: work.id })}
                  className="group flex flex-1 cursor-pointer flex-col text-left"
                >
                  <ArchiveMediaFrame
                    image={work.image}
                    alt={work.title}
                    recordCode={work.id}
                    aspectClass="aspect-[4/3]"
                    compact
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5C4633]">
                    <span className="font-medium text-[#7A271A]">{work.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{work.period}</span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#2C1C10] group-hover:text-[#7A271A]">
                    {work.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#6E5641]">{work.author}</p>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C4633]">
                    {work.description}
                  </p>
                </button>
              </article>
            ))}
          </div>
        )
      ) : filteredHeritage.length === 0 ? (
        <div className="mt-8 border border-[#D6C7B2] bg-[#EFE8DA] p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-[#2C1C10]">
            Chưa tìm thấy hồ sơ di sản phù hợp
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-md bg-[#3B2616] px-5 text-sm font-medium text-[#FAF6EE]"
          >
            Xem toàn bộ hồ sơ di sản
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredHeritage.map((item) => (
            <article key={item.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => onSelectRecord({ kind: 'heritage', id: item.id })}
                className="group flex flex-1 cursor-pointer flex-col text-left"
              >
                <ArchiveMediaFrame
                  image={item.image}
                  alt={item.heritage_name}
                  recordCode={item.id}
                  aspectClass="aspect-[4/3]"
                  compact
                />
                <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5C4633]">
                  <span className="font-medium text-[#7A271A]">{item.cultural_region}</span>
                  <span aria-hidden="true">·</span>
                  <span>Dân tộc {item.ethnic_group}</span>
                </div>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#2C1C10] group-hover:text-[#7A271A]">
                  {item.heritage_name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#6E5641]">
                  Tên địa phương: {item.local_name}
                </p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C4633]">
                  {item.description}
                </p>
                <p className="mt-auto pt-3 text-xs text-[#6E5641]">
                  Địa bàn hiện nay: {item.location_current}
                </p>
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

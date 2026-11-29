import { useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import {
  HERITAGE_DATA,
  HERO_LIBRARY_IMAGE,
  SOURCES_DATA,
  WORK_CATEGORIES,
  WORKS_DATA,
} from '../data/archiveData';
import type { AppPage, DetailSelection } from '../types/archive';
import { ArchiveMediaFrame } from './WorkVisual';

interface HomePageProps {
  onNavigate: (page: AppPage) => void;
  onSelectRecord: (selection: DetailSelection) => void;
  onQuickSearch: (query: string, category?: string, tab?: 'works' | 'heritage') => void;
}

export function HomePage({
  onNavigate,
  onSelectRecord,
  onQuickSearch,
}: HomePageProps) {
  const [heroSearch, setHeroSearch] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);

  const featuredWorks = WORKS_DATA.filter((w) => w.featured).slice(0, 3);
  const featuredHeritage = HERITAGE_DATA.slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(heroSearch.trim());
  };

  return (
    <div className="bg-[#FAF6EE]">
      {/* Operational Utility Strip */}
      <div className="border-b border-[#D6C7B2] bg-[#EFE8DA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 text-xs text-[#5C4633] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Thư viện số phi lợi nhuận toàn quốc · Không thu phí · Chỉ công bố dữ liệu có nguồn
            kiểm chứng
          </p>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="cursor-pointer self-start font-medium text-[#7A271A] hover:underline sm:self-auto"
          >
            Xem giới thiệu & phạm vi thử nghiệm
          </button>
        </div>
      </div>

      {/* Banner & Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#7A271A]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Thư Viện Xưa – Lưu giữ tinh hoa, kết nối các thế hệ</span>
              </div>

              <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#2C1C10] sm:text-5xl">
                Không gian số lưu giữ văn học cổ & di sản truyền thống Việt Nam
              </h1>

              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#5C4633]">
                Dự án thư viện số phi lợi nhuận giúp học sinh, sinh viên, giáo viên và người nghiên
                cứu tra cứu tác phẩm văn học, sách cổ, truyện dân gian cùng hồ sơ di sản văn hóa
                phi vật thể được xác minh nguồn gốc trên phạm vi toàn quốc.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="home-search" className="sr-only">
                  Tìm kiếm tác phẩm hoặc hồ sơ di sản
                </label>
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C735B]"
                    aria-hidden="true"
                  />
                  <input
                    id="home-search"
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Nhập tên tác phẩm, tác giả hoặc tên di sản..."
                    className="h-11 w-full rounded-md border border-[#C4B299] bg-white pr-4 pl-10 text-sm text-[#2C1C10] placeholder:text-[#8C735B] focus:border-[#7A271A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-md bg-[#3B2616] px-5 text-sm font-medium text-[#FAF6EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2C1C10]"
                >
                  Tìm kiếm
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-md bg-[#7A271A] px-5 text-sm font-medium text-[#FAF6EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#5E1D13]"
                >
                  Vào kho tàng tác phẩm
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('qa')}
                  className="inline-flex h-11 cursor-pointer items-center rounded-md border border-[#C4B299] bg-[#FAF6EE] px-5 text-sm font-medium text-[#3B2616] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFE8DA]"
                >
                  Hỏi Trợ lý Gemini
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden border border-[#D6C7B2] bg-[#EFE8DA]">
                {!heroImgError ? (
                  <img
                    src={HERO_LIBRARY_IMAGE}
                    alt="Hình ảnh minh họa không gian đọc sách cổ và bàn nghiên cứu thư viện"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                  />
                ) : (
                  <div className="flex aspect-[16/10] h-full w-full flex-col items-center justify-center bg-[#EFE8DA] p-8 text-center">
                    <p className="font-serif text-2xl font-semibold text-[#3B2616]">
                      Thư Viện Xưa
                    </p>
                    <p className="mt-1 text-sm text-[#5C4633]">
                      Không gian số lưu giữ tinh hoa văn hóa Việt Nam
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2 font-serif text-xs italic text-[#6E5641]">
                Ảnh minh họa không gian thư viện sách cổ (không sử dụng ảnh tạo bằng AI thay cho
                tư liệu lịch sử hoặc người thực hành di sản).
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-10 grid grid-cols-2 border-y border-[#D6C7B2] py-5 md:grid-cols-4">
          <div className="pr-4">
            <p className="font-serif text-3xl font-semibold text-[#3B2616] tabular-nums">
              {WORKS_DATA.length}
            </p>
            <p className="mt-1 text-xs text-[#5C4633]">Tác phẩm văn học có nguồn xác minh</p>
          </div>
          <div className="border-l border-[#D6C7B2] px-4">
            <p className="font-serif text-3xl font-semibold text-[#3B2616] tabular-nums">
              {HERITAGE_DATA.length}
            </p>
            <p className="mt-1 text-xs text-[#5C4633]">Hồ sơ di sản phi vật thể đã xác thực</p>
          </div>
          <div className="mt-4 border-t border-[#D6C7B2] pt-4 pr-4 md:mt-0 md:border-t-0 md:border-l md:px-4 md:pt-0">
            <p className="font-serif text-3xl font-semibold text-[#3B2616] tabular-nums">
              {SOURCES_DATA.length}
            </p>
            <p className="mt-1 text-xs text-[#5C4633]">Nguồn tư liệu & cơ quan lưu trữ</p>
          </div>
          <div className="mt-4 border-t border-l border-[#D6C7B2] pt-4 pl-4 md:mt-0 md:border-t-0 md:pt-0">
            <p className="font-serif text-3xl font-semibold text-[#3B2616] tabular-nums">06</p>
            <p className="mt-1 text-xs text-[#5C4633]">Màn hình tra cứu liên kết đồng bộ</p>
          </div>
        </div>
      </section>

      {/* Danh mục tác phẩm & nhóm dữ liệu */}
      <section className="border-y border-[#D6C7B2] bg-[#EFE8DA]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#7A271A]">Danh mục lưu trữ</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2C1C10]">
                Các nhóm thể loại trong thư viện
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="cursor-pointer self-start text-sm font-medium text-[#3B2616] hover:text-[#7A271A] hover:underline sm:self-auto"
            >
              Mở toàn bộ kho tàng →
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORK_CATEGORIES.map((category, idx) => {
              const count = WORKS_DATA.filter((w) => w.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onQuickSearch('', category, 'works')}
                  className="flex cursor-pointer items-center justify-between gap-4 border border-[#D6C7B2] bg-[#FAF6EE] p-5 text-left transition-colors hover:border-[#7A271A]"
                >
                  <div>
                    <p className="font-mono text-xs text-[#8C735B] tabular-nums">0{idx + 1}</p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#2C1C10]">
                      {category}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-xs text-[#5C4633]">
                    <span className="tabular-nums">{count} tác phẩm</span>
                    <ArrowRight className="h-4 w-4 text-[#7A271A]" aria-hidden="true" />
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onQuickSearch('', undefined, 'heritage')}
              className="flex cursor-pointer items-center justify-between gap-4 border border-[#7A271A]/40 bg-[#FAF6EE] p-5 text-left transition-colors hover:border-[#7A271A]"
            >
              <div>
                <p className="font-mono text-xs text-[#7A271A]">Nhóm B</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#2C1C10]">
                  Hồ sơ di sản văn hóa phi vật thể
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-xs text-[#7A271A]">
                <span className="tabular-nums">{HERITAGE_DATA.length} hồ sơ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Tác phẩm nổi bật */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 border-b border-[#D6C7B2] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#7A271A]">Nhóm A · Tác phẩm văn học & sách cổ</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2C1C10]">
              Tác phẩm nổi bật
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onQuickSearch('', undefined, 'works')}
            className="cursor-pointer self-start text-sm font-medium text-[#3B2616] hover:text-[#7A271A] hover:underline sm:self-auto"
          >
            Xem tất cả tác phẩm →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredWorks.map((work) => (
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
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#2C1C10] group-hover:text-[#7A271A]">
                  {work.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#6E5641]">{work.author}</p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C4633]">
                  {work.description}
                </p>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Giới thiệu mục đích bảo tồn & Hồ sơ di sản */}
      <section className="border-t border-[#D6C7B2] bg-[#F4EFE4]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#7A271A]">Mục đích bảo tồn</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2C1C10]">
                Gìn giữ tri thức cộng đồng & truyền dạy dân gian
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4633]">
                Bên cạnh thư mục tác phẩm thành văn, Thư Viện Xưa dành khu vực riêng cho hồ sơ di
                sản văn hóa phi vật thể nhằm ghi nhận cộng đồng chủ thể, địa bàn hiện nay và địa
                bàn lịch sử của các hình thức diễn xướng truyền miệng.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4633]">
                Dữ liệu chính thức chỉ đưa vào những hồ sơ đã có nguồn xác minh rõ ràng, tuyệt đối
                không tự tạo hồ sơ giả và luôn tôn trọng quyền sử dụng tư liệu của cộng đồng.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onQuickSearch('', undefined, 'heritage')}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#3B2616] px-4 text-sm font-medium text-[#FAF6EE] transition-colors hover:bg-[#2C1C10]"
                >
                  Xem hồ sơ di sản
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('sources')}
                  className="inline-flex h-10 cursor-pointer items-center rounded-md border border-[#C4B299] px-4 text-sm font-medium text-[#3B2616] transition-colors hover:bg-[#EFE8DA]"
                >
                  Nguồn tư liệu & cộng đồng
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#D6C7B2] border-y border-[#D6C7B2] bg-[#FAF6EE]">
                {featuredHeritage.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectRecord({ kind: 'heritage', id: item.id })}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-[#EFE8DA]/60"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E5641]">
                        <span className="font-mono tabular-nums text-[#7A271A]">{item.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.cultural_region}</span>
                        <span aria-hidden="true">·</span>
                        <span>Dân tộc {item.ethnic_group}</span>
                      </div>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#2C1C10]">
                        {item.heritage_name}
                      </h3>
                      <p className="mt-1 text-xs text-[#5C4633]">
                        Cộng đồng: {item.community}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6E5641]">
                        Địa bàn hiện nay: {item.location_current}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#7A271A]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

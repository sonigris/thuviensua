import { ArrowLeft, MessageSquareText } from 'lucide-react';
import { HERITAGE_DATA, WORKS_DATA } from '../data/archiveData';
import type { DetailSelection } from '../types/archive';
import { ArchiveMediaFrame } from './WorkVisual';

interface WorkDetailPageProps {
  selection: DetailSelection;
  onBack: () => void;
  onAskGeminiAboutRecord: (focus: { kind: 'work' | 'heritage'; id: string; label: string }) => void;
}

export function WorkDetailPage({
  selection,
  onBack,
  onAskGeminiAboutRecord,
}: WorkDetailPageProps) {
  if (selection.kind === 'heritage') {
    const item = HERITAGE_DATA.find((h) => h.id === selection.id) ?? HERITAGE_DATA[0];

    return (
      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#5C4633] hover:text-[#7A271A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại Kho tàng
        </button>

        <header className="mt-6 border-b border-[#D6C7B2] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C4633]">
            <span className="font-medium text-[#7A271A]">Hồ sơ di sản phi vật thể</span>
            <span aria-hidden="true">·</span>
            <span>{item.cultural_region}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.id}</span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-serif text-4xl font-semibold leading-tight text-[#2C1C10] sm:text-5xl">
                {item.heritage_name}
              </h1>
              <p className="mt-2 text-base text-[#5C4633]">
                Tên gọi địa phương: <span className="font-medium text-[#2C1C10]">{item.local_name}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskGeminiAboutRecord({
                  kind: 'heritage',
                  id: item.id,
                  label: item.heritage_name,
                })
              }
              className="inline-flex h-11 cursor-pointer items-center gap-2 self-start rounded-md bg-[#7A271A] px-5 text-sm font-medium text-[#FAF6EE] whitespace-nowrap shrink-0 hover:bg-[#5E1D13] lg:self-auto"
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Tra cứu cùng Trợ lý Gemini
            </button>
          </div>
        </header>

        <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ArchiveMediaFrame
              image={item.image}
              alt={item.heritage_name}
              recordCode={item.id}
              permissionNote={item.image_permission_note}
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Thông tin hồ sơ di sản (Nhóm B)
            </h2>
            <dl className="mt-4 divide-y divide-[#D6C7B2] border-y border-[#D6C7B2] text-sm">
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Mã hồ sơ</dt>
                <dd className="font-mono text-[#2C1C10] tabular-nums sm:col-span-2">{item.id}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Cộng đồng chủ thể</dt>
                <dd className="font-medium text-[#2C1C10] sm:col-span-2">{item.community}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Dân tộc / Vùng văn hóa</dt>
                <dd className="text-[#2C1C10] sm:col-span-2">
                  Dân tộc {item.ethnic_group} · {item.cultural_region}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Địa bàn hiện nay</dt>
                <dd className="font-medium text-[#2C1C10] sm:col-span-2">
                  {item.location_current}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Địa bàn tại thời điểm tư liệu</dt>
                <dd className="text-[#2C1C10] sm:col-span-2">{item.location_historical}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Thực hành văn hóa</dt>
                <dd className="text-[#2C1C10] sm:col-span-2">{item.practice}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Ghi nhận cung cấp</dt>
                <dd className="text-[#5C4633] sm:col-span-2">{item.contributor}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Phạm vi công bố</dt>
                <dd className="text-[#5C4633] sm:col-span-2">{item.permission}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="font-medium text-[#5C4633]">Nguồn tham khảo</dt>
                <dd className="text-[#2C1C10] sm:col-span-2">{item.source}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-12 grid grid-cols-1 gap-8 border-t border-[#D6C7B2] pt-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Mô tả di sản
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2C1C10]">{item.description}</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Bối cảnh thực hành & truyền dạy
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2C1C10]">{item.context}</p>
          </div>
        </section>
      </article>
    );
  }

  const work = WORKS_DATA.find((w) => w.id === selection.id) ?? WORKS_DATA[0];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#5C4633] hover:text-[#7A271A]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Quay lại Kho tàng
      </button>

      <header className="mt-6 border-b border-[#D6C7B2] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C4633]">
          <span className="font-medium text-[#7A271A]">{work.category}</span>
          <span aria-hidden="true">·</span>
          <span>{work.period}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{work.id}</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#2C1C10] sm:text-5xl">
              {work.title}
            </h1>
            <p className="mt-2 text-base text-[#5C4633]">
              Tác giả / Nguồn ghi nhận: <span className="font-medium text-[#2C1C10]">{work.author}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskGeminiAboutRecord({
                kind: 'work',
                id: work.id,
                label: work.title,
              })
            }
            className="inline-flex h-11 cursor-pointer items-center gap-2 self-start rounded-md bg-[#7A271A] px-5 text-sm font-medium text-[#FAF6EE] whitespace-nowrap shrink-0 hover:bg-[#5E1D13] lg:self-auto"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Hỏi Trợ lý Gemini về tác phẩm này
          </button>
        </div>
      </header>

      {/* Media & Metadata */}
      <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ArchiveMediaFrame
            image={work.image}
            alt={work.title}
            recordCode={work.id}
            permissionNote={work.image_permission_note}
            aspectClass="aspect-[4/3]"
          />
          <p className="mt-2 font-serif text-xs italic text-[#6E5641]">
            Tư liệu hình ảnh chỉ hiển thị khi có nguồn ảnh được phép sử dụng.
          </p>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
            Thông tin tác phẩm (Nhóm A)
          </h2>
          <dl className="mt-4 divide-y divide-[#D6C7B2] border-y border-[#D6C7B2] text-sm">
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Mã bản ghi</dt>
              <dd className="font-mono text-[#2C1C10] tabular-nums sm:col-span-2">{work.id}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Tác giả / Biên soạn</dt>
              <dd className="font-medium text-[#2C1C10] sm:col-span-2">{work.author}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Thời kỳ</dt>
              <dd className="text-[#2C1C10] sm:col-span-2">{work.period}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Xuất xứ</dt>
              <dd className="text-[#2C1C10] sm:col-span-2">{work.origin}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Địa bàn hiện nay</dt>
              <dd className="text-[#2C1C10] sm:col-span-2">{work.location_current}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Địa bàn lịch sử</dt>
              <dd className="text-[#2C1C10] sm:col-span-2">{work.location_historical}</dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
              <dt className="font-medium text-[#5C4633]">Nguồn tham khảo</dt>
              <dd className="text-[#2C1C10] sm:col-span-2">{work.source}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Reading Narrative */}
      <section className="mt-12 space-y-10 border-t border-[#D6C7B2] pt-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Nội dung giới thiệu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2C1C10]">{work.description}</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Giá trị văn hóa
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2C1C10]">{work.cultural_value}</p>
          </div>
        </div>

        <div className="border-y border-[#D6C7B2] bg-[#EFE8DA]/60 px-6 py-8 sm:px-8">
          <p className="text-xs font-semibold text-[#7A271A]">
            Nội dung đọc trong phạm vi được phép công bố
          </p>
          <div className="mt-4 whitespace-pre-line font-serif text-xl leading-relaxed text-[#2C1C10]">
            {work.content}
          </div>
          <p className="mt-5 border-t border-[#D6C7B2] pt-3 text-xs italic text-[#5C4633]">
            Quyền công bố: {work.content_permission}
          </p>
        </div>
      </section>
    </article>
  );
}

import { ExternalLink } from 'lucide-react';
import { HERITAGE_DATA, SOURCES_DATA, WORKS_DATA } from '../data/archiveData';
import type { DetailSelection } from '../types/archive';

interface SourcesPageProps {
  onSelectRecord: (selection: DetailSelection) => void;
}

export function SourcesPage({ onSelectRecord }: SourcesPageProps) {
  const resolveRecordLabel = (id: string): { kind: 'work' | 'heritage'; label: string } => {
    const work = WORKS_DATA.find((w) => w.id === id);
    if (work) return { kind: 'work', label: `${work.id} · ${work.title}` };
    const heritage = HERITAGE_DATA.find((h) => h.id === id);
    if (heritage) return { kind: 'heritage', label: `${heritage.id} · ${heritage.heritage_name}` };
    return { kind: 'work', label: id };
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="border-b border-[#D6C7B2] pb-6">
        <p className="text-sm font-medium text-[#7A271A]">
          Màn hình 5 · Minh bạch tư liệu & quyền sử dụng
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#2C1C10]">
          Nguồn tư liệu và ghi nhận cộng đồng
        </h1>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#5C4633]">
          Tổng hợp danh sách nguồn tham khảo, đường dẫn tài liệu công khai, cơ quan lưu trữ,
          cộng đồng cung cấp tư liệu, phạm vi được phép sử dụng và ghi nhận các cá nhân, tập thể
          tham gia bảo tồn. Hệ thống không công bố thông tin cá nhân riêng tư của người cung cấp.
        </p>
      </header>

      {/* Sources Registry Table */}
      <section className="mt-8" aria-label="Danh sách nguồn tư liệu">
        <div className="overflow-x-auto border-y border-[#D6C7B2]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D6C7B2] bg-[#EFE8DA] text-xs font-semibold text-[#5C4633]">
                <th className="py-3.5 pr-3 pl-3">Mã</th>
                <th className="px-4 py-3.5">Nguồn tư liệu & Đường dẫn</th>
                <th className="px-4 py-3.5">Cơ quan lưu trữ & Người cung cấp</th>
                <th className="px-4 py-3.5">Phạm vi sử dụng & Ghi nhận bảo tồn</th>
                <th className="py-3.5 pr-3 pl-4">Bản ghi liên quan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D6C7B2]">
              {SOURCES_DATA.map((src) => (
                <tr key={src.id} className="align-top transition-colors hover:bg-[#EFE8DA]/50">
                  <td className="py-4 pr-3 pl-3 font-mono text-xs text-[#6E5641] tabular-nums whitespace-nowrap">
                    {src.id}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-serif text-lg font-semibold text-[#2C1C10]">{src.title}</p>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#7A271A] hover:underline"
                    >
                      <span>{src.url}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </td>
                  <td className="px-4 py-4 text-[#2C1C10]">
                    <p className="font-medium">{src.archive_institution}</p>
                    <p className="mt-1 text-xs text-[#5C4633]">
                      Cung cấp: {src.provider_credit}
                    </p>
                  </td>
                  <td className="max-w-sm px-4 py-4 text-[#2C1C10]">
                    <p className="text-xs leading-relaxed">
                      <span className="font-semibold text-[#5C4633]">Phạm vi sử dụng: </span>
                      {src.usage_scope}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C4633]">
                      <span className="font-semibold text-[#3B2616]">Ghi nhận bảo tồn: </span>
                      {src.preservation_recognition}
                    </p>
                  </td>
                  <td className="py-4 pr-3 pl-4">
                    <div className="flex flex-col items-start gap-1.5">
                      {src.related_record_ids.map((id) => {
                        const resolved = resolveRecordLabel(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() =>
                              onSelectRecord({ kind: resolved.kind, id })
                            }
                            className="cursor-pointer text-left text-xs font-medium text-[#7A271A] hover:underline"
                          >
                            {resolved.label}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Community & Historical-Current Location Matrix for Heritage */}
      <section className="mt-14">
        <div className="border-b border-[#D6C7B2] pb-4">
          <p className="text-sm font-medium text-[#7A271A]">Ghi nhận cộng đồng bảo tồn di sản</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2C1C10]">
            Đối chiếu cộng đồng, địa bàn hiện nay & địa bàn lịch sử
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HERITAGE_DATA.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-[#D6C7B2] bg-[#EFE8DA]/60 p-6"
            >
              <div>
                <p className="font-mono text-xs text-[#7A271A] tabular-nums">{item.id}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#2C1C10]">
                  {item.heritage_name}
                </h3>
                <dl className="mt-4 space-y-2 border-t border-[#D6C7B2] pt-3 text-xs leading-relaxed">
                  <div>
                    <dt className="font-semibold text-[#5C4633]">Cộng đồng:</dt>
                    <dd className="text-[#2C1C10]">{item.community}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#5C4633]">Địa bàn hiện nay:</dt>
                    <dd className="text-[#2C1C10]">{item.location_current}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#5C4633]">Địa bàn tại thời điểm tư liệu:</dt>
                    <dd className="text-[#2C1C10]">{item.location_historical}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#5C4633]">Ghi nhận đóng góp:</dt>
                    <dd className="text-[#5C4633]">{item.contributor}</dd>
                  </div>
                </dl>
              </div>
              <button
                type="button"
                onClick={() => onSelectRecord({ kind: 'heritage', id: item.id })}
                className="mt-4 self-start cursor-pointer text-xs font-medium text-[#7A271A] hover:underline"
              >
                Xem chi tiết hồ sơ {item.id} →
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

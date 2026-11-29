import { ArrowRight } from 'lucide-react';
import type { AppPage } from '../types/archive';

interface AboutPageProps {
  onNavigate: (page: AppPage) => void;
}

const OBJECTIVES = [
  'Tạo không gian lưu trữ số miễn phí để tra cứu tác phẩm văn học, sách cổ và truyện dân gian Việt Nam.',
  'Giới thiệu nguồn gốc, bối cảnh lịch sử và giá trị văn hóa của từng tác phẩm dựa trên nguồn xác minh.',
  'Xây dựng khu vực hồ sơ di sản văn hóa phi vật thể ghi nhận cộng đồng, người nắm giữ và hoạt động truyền dạy.',
  'Ứng dụng Gemini một cách an toàn để hỗ trợ người học tìm kiếm và giải thích thông tin theo đúng dữ liệu thư viện.',
];

const TARGET_USERS = [
  'Học sinh và sinh viên đang học tập, ôn luyện và tìm hiểu văn học Việt Nam.',
  'Người yêu thích văn học cổ điển, truyện dân gian và văn hóa truyền thống.',
  'Giáo viên và giảng viên cần tư liệu tham khảo có trích dẫn nguồn rõ ràng.',
  'Người nghiên cứu văn hóa, lịch sử địa phương và di sản phi vật thể.',
  'Người sưu tầm sách và tư liệu cổ cần đối chiếu thư mục cơ bản.',
];

const LIMITATIONS = [
  'Sản phẩm đang ở giai đoạn phiên bản thử nghiệm, số lượng tác phẩm và hồ sơ di sản được giới hạn theo các nguồn đã kiểm chứng và nằm trong phạm vi cho phép công bố.',
  'Thư viện chưa số hóa toàn bộ sách cổ hay văn bản Hán Nôm gốc, đồng thời chưa thể thay thế các cơ quan lưu trữ, bảo tàng hoặc thư viện chuyên ngành.',
  'Các bản ghi chưa được cấp phép hình ảnh sẽ hiển thị khu vực ảnh trống kèm thông báo chưa có tư liệu, không sử dụng ảnh AI thay thế cho hiện vật hay người thực hành di sản.',
  'Hệ thống hoạt động phi lợi nhuận: không có chức năng mua bán, thanh toán, thu phí hay quảng cáo.',
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="border-b border-[#D6C7B2] pb-8">
        <p className="text-sm font-medium text-[#7A271A]">Màn hình 6 · Thông tin dự án</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#2C1C10] sm:text-5xl">
          Giới thiệu Thư Viện Xưa
        </h1>
        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#5C4633]">
          “THƯ VIỆN XƯA – Lưu giữ tinh hoa, kết nối các thế hệ” ra đời với mong muốn đưa những tác
          phẩm văn học cổ điển, truyện dân gian và thực hành di sản truyền thống trên khắp mọi
          miền Việt Nam đến gần hơn với học sinh, sinh viên và công chúng trẻ qua giao diện tra cứu
          đơn giản, chuẩn mực.
        </p>
      </header>

      {/* Câu chuyện dự án, Mục tiêu & Phạm vi */}
      <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Câu chuyện & Phạm vi dự án
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2C1C10]">
              Nhiều tác phẩm cổ và tri thức truyền miệng dân gian hiện phân tán ở nhiều nguồn lưu
              trữ hoặc dần mai một trong đời sống hiện đại. Thư Viện Xưa kết hợp cấu trúc dữ liệu
              hai nhánh riêng biệt (Tác phẩm thành văn và Hồ sơ di sản phi vật thể) trên phạm vi
              toàn quốc Việt Nam, giúp việc học tập và tìm hiểu nguồn gốc văn hóa trở nên thuận
              tiện hơn trên cả máy tính lẫn điện thoại.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">Mục tiêu cốt lõi</h2>
            <ol className="mt-4 divide-y divide-[#D6C7B2] border-y border-[#D6C7B2]">
              {OBJECTIVES.map((item, idx) => (
                <li key={idx} className="flex gap-4 py-3.5 text-sm leading-relaxed text-[#2C1C10]">
                  <span className="font-mono text-xs font-semibold text-[#7A271A] tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-5">
          <div className="border border-[#D6C7B2] bg-[#EFE8DA] p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Đối tượng sử dụng
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2C1C10]">
              {TARGET_USERS.map((u, idx) => (
                <li key={idx} className="border-b border-[#D6C7B2] pb-2.5 last:border-b-0 last:pb-0">
                  {u}
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory Student Internship Block */}
          <div className="border border-[#7A271A]/40 bg-[#FAF6EE] p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
              Thông tin sinh viên thực hiện
            </h2>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#2C1C10]">
              <p>
                <strong>Sản phẩm thực tập của:</strong> [Họ và tên]
              </p>
              <p>
                <strong>Mã sinh viên:</strong> [MSV]
              </p>
              <p>
                <strong>Nhóm:</strong> [Số nhóm]
              </p>
              <p>
                Chương trình Thực tập sinh Đợt 15 FPT Polytechnic và IMTA TECH.
              </p>
              <p className="border-t border-[#D6C7B2] pt-3 font-medium text-[#7A271A]">
                Đây là sản phẩm xã hội phi lợi nhuận phục vụ mục đích lưu giữ, giới thiệu và bảo
                tồn giá trị văn hóa Việt Nam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Những giới hạn của sản phẩm */}
      <section className="mt-12 border border-[#C4B299] bg-[#EFE8DA] p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-[#2C1C10]">
          Những giới hạn của sản phẩm
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2C1C10]">
          {LIMITATIONS.map((lim, idx) => (
            <li key={idx}>• {lim}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-[#3B2616] px-5 text-sm font-medium text-[#FAF6EE] hover:bg-[#2C1C10]"
          >
            Khám phá kho tàng
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('qa')}
            className="inline-flex h-10 cursor-pointer items-center rounded-md border border-[#3B2616] px-5 text-sm font-medium text-[#3B2616] hover:bg-[#FAF6EE]"
          >
            Tra cứu với Trợ lý Gemini
          </button>
        </div>
      </section>
    </div>
  );
}

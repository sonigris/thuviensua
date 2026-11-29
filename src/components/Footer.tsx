import type { AppPage } from '../types/archive';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#D6C7B2] bg-[#EFE8DA] text-[#2C1C10]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-xl font-bold text-[#3B2616]">Thư Viện Xưa</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C4633]">
              Lưu giữ tinh hoa, kết nối các thế hệ. Thư viện số phi lợi nhuận lưu giữ, giới thiệu
              và bảo tồn tác phẩm văn học, sách cổ, truyện dân gian và hồ sơ di sản văn hóa phi
              vật thể Việt Nam.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#6E5641]">Liên kết màn hình</p>
            <ul className="mt-3 space-y-2 text-sm text-[#2C1C10]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="cursor-pointer hover:text-[#7A271A] hover:underline"
                >
                  Kho tàng tác phẩm
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('qa')}
                  className="cursor-pointer hover:text-[#7A271A] hover:underline"
                >
                  Trợ lý Thư Viện Xưa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sources')}
                  className="cursor-pointer hover:text-[#7A271A] hover:underline"
                >
                  Nguồn tư liệu & Cộng đồng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer hover:text-[#7A271A] hover:underline"
                >
                  Giới thiệu dự án
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#6E5641]">Cam kết phi lợi nhuận</p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4633]">
              Không thu phí, không quảng cáo, không giao dịch mua bán và tôn trọng quyền tư liệu
              của cơ quan lưu trữ cùng cộng đồng.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#D6C7B2] pt-6 text-xs text-[#6E5641] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Thư Viện Xưa – Dự án xã hội phi lợi nhuận phục vụ văn hóa Việt Nam.</p>
          <p>Phạm vi toàn quốc · Thực tập sinh Đợt 15 FPT Polytechnic & IMTA TECH.</p>
        </div>
      </div>
    </footer>
  );
}

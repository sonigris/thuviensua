import { useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { HERITAGE_DATA, WORKS_DATA } from '../data/archiveData';
import type { ChatMessage, DetailSelection } from '../types/archive';

interface GeminiQAPageProps {
  focusRecord: { kind: 'work' | 'heritage'; id: string; label: string } | null;
  onChangeFocusRecord: (
    focus: { kind: 'work' | 'heritage'; id: string; label: string } | null
  ) => void;
  onSelectRecord: (selection: DetailSelection) => void;
}

const SAMPLE_QUESTIONS = [
  'Cho biết thông tin, xuất xứ và nguồn tham khảo của Truyện Kiều trong kho tư liệu.',
  'Hồ sơ thực hành Hát Xẩm Yên Mô gắn với cộng đồng và địa bàn nào?',
  'Cộng đồng và địa bàn của Thực hành Kể Khan (Sử thi Ê Đê) là ở đâu?',
  'Thư viện có dữ liệu về tác phẩm Số Đỏ của Vũ Trọng Phụng không?',
];

export function GeminiQAPage({
  focusRecord,
  onChangeFocusRecord,
  onSelectRecord,
}: GeminiQAPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          focusRecord,
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };

      if (!response.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: '',
            error: data.error ?? 'Không thể nhận phản hồi từ hệ thống tra cứu.',
            timestamp: new Date().toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);
      } else {
        const answerText = data.answer;
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: answerText,
            timestamp: new Date().toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: '',
          error: 'Lỗi kết nối mạng khi gửi yêu cầu tra cứu. Vui lòng thử lại.',
          timestamp: new Date().toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectChange = (val: string) => {
    if (!val) {
      onChangeFocusRecord(null);
      return;
    }
    const [kind, id] = val.split(':') as ['work' | 'heritage', string];
    if (kind === 'work') {
      const w = WORKS_DATA.find((item) => item.id === id);
      if (w) onChangeFocusRecord({ kind: 'work', id: w.id, label: w.title });
    } else {
      const h = HERITAGE_DATA.find((item) => item.id === id);
      if (h) onChangeFocusRecord({ kind: 'heritage', id: h.id, label: h.heritage_name });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="border-b border-[#D6C7B2] pb-6">
        <p className="text-sm font-medium text-[#7A271A]">Màn hình 4 · Tích hợp Gemini</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#2C1C10]">
          Trợ lý Thư Viện Xưa
        </h1>
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#5C4633]">
          Hỗ trợ tìm kiếm và giải thích thông tin dựa hoàn toàn trên dữ liệu xác thực của thư
          viện. Mọi câu trả lời đều kèm tên bản ghi, nguồn tham khảo và ghi rõ cộng đồng – địa bàn
          đối với hồ sơ di sản.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-[#D6C7B2] bg-[#EFE8DA] p-5">
            <label htmlFor="focus-record-select" className="block text-xs font-semibold text-[#5C4633]">
              Ưu tiên tra cứu bản ghi (tùy chọn)
            </label>
            <select
              id="focus-record-select"
              value={focusRecord ? `${focusRecord.kind}:${focusRecord.id}` : ''}
              onChange={(e) => handleSelectChange(e.target.value)}
              className="mt-2 h-11 w-full rounded-md border border-[#C4B299] bg-white px-3 text-sm text-[#2C1C10] focus:border-[#7A271A] focus:outline-none"
            >
              <option value="">Toàn bộ dữ liệu xác thực Thư Viện Xưa</option>
              <optgroup label="Nhóm A: Tác phẩm">
                {WORKS_DATA.map((w) => (
                  <option key={w.id} value={`work:${w.id}`}>
                    {w.id} · {w.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Nhóm B: Hồ sơ di sản">
                {HERITAGE_DATA.map((h) => (
                  <option key={h.id} value={`heritage:${h.id}`}>
                    {h.id} · {h.heritage_name}
                  </option>
                ))}
              </optgroup>
            </select>

            {focusRecord && (
              <button
                type="button"
                onClick={() =>
                  onSelectRecord({ kind: focusRecord.kind, id: focusRecord.id })
                }
                className="mt-3 cursor-pointer text-xs font-medium text-[#7A271A] hover:underline"
              >
                Mở trang chi tiết {focusRecord.id} →
              </button>
            )}
          </div>

          <div className="border border-[#D6C7B2] bg-[#FAF6EE] p-5 text-xs leading-relaxed text-[#5C4633]">
            <p className="font-semibold text-[#2C1C10]">Nguyên tắc trả lời trung thực</p>
            <ul className="mt-2 space-y-1.5">
              <li>• Chỉ trả lời dựa trên bản ghi đã xác minh trong hệ thống.</li>
              <li>• Không tự bịa thông tin lịch sử, tác giả, niên đại hay xuất xứ.</li>
              <li>
                • Nếu chưa có dữ liệu phù hợp sẽ thông báo:{' '}
                <em>“Thư viện hiện chưa có tư liệu xác thực về nội dung này.”</em>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#5C4633]">Câu hỏi gợi ý</p>
            <div className="mt-2 space-y-2">
              {SAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendQuestion(q)}
                  className="w-full cursor-pointer border border-[#D6C7B2] bg-[#FAF6EE] p-3 text-left text-xs leading-relaxed text-[#2C1C10] transition-colors hover:bg-[#EFE8DA] disabled:opacity-60"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Chat Area */}
        <section className="flex flex-col lg:col-span-8" aria-label="Khung hỏi đáp Trợ lý Thư Viện Xưa">
          <div className="flex items-center justify-between border-b border-[#D6C7B2] pb-3">
            <p className="text-xs text-[#5C4633]">
              {focusRecord
                ? `Đang ưu tiên đối chiếu: ${focusRecord.id} – ${focusRecord.label}`
                : 'Đang tra cứu trên toàn bộ dữ liệu chính thức'}
            </p>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#5C4633] hover:text-[#7A271A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Xóa hội thoại
              </button>
            )}
          </div>

          <div className="min-h-[360px] flex-1 space-y-6 py-6">
            {messages.length === 0 ? (
              <div className="border border-[#D6C7B2] bg-[#EFE8DA]/50 p-8 text-center">
                <p className="font-serif text-2xl font-semibold text-[#2C1C10]">
                  Nhập câu hỏi để tra cứu tư liệu
                </p>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#5C4633]">
                  Trợ lý sẽ đọc trực tiếp kho tác phẩm và hồ sơ di sản đã xác minh để giải đáp
                  kèm nguồn tham khảo cụ thể.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`border-b border-[#D6C7B2] pb-6 ${
                    msg.role === 'user' ? 'bg-[#EFE8DA]/50 p-5' : 'px-1'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-[#5C4633]">
                    <span className="font-semibold text-[#2C1C10]">
                      {msg.role === 'user' ? 'Người tra cứu' : 'Trợ lý Thư Viện Xưa'}
                    </span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                  </div>

                  {msg.error ? (
                    <div
                      role="alert"
                      className="mt-3 border border-[#7A271A]/40 bg-[#7A271A]/5 p-4 text-sm text-[#7A271A]"
                    >
                      {msg.error}
                    </div>
                  ) : (
                    <div className="mt-3 max-w-[68ch] whitespace-pre-wrap text-sm leading-[1.75] text-[#2C1C10]">
                      {msg.content}
                    </div>
                  )}
                </div>
              ))
            )}

            {isLoading && (
              <div className="border-b border-[#D6C7B2] pb-6 px-1">
                <p className="text-xs font-semibold text-[#7A271A]">
                  Đang đối chiếu dữ liệu trong kho lưu trữ...
                </p>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="border-t border-[#D6C7B2] pt-4"
          >
            <label htmlFor="qa-input" className="sr-only">
              Khung nhập câu hỏi
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <textarea
                id="qa-input"
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendQuestion(input);
                  }
                }}
                placeholder="Nhập câu hỏi về tác phẩm, tác giả, thời kỳ hoặc hồ sơ di sản..."
                className="flex-1 resize-none rounded-md border border-[#C4B299] bg-white px-4 py-2.5 text-sm text-[#2C1C10] placeholder:text-[#8C735B] focus:border-[#7A271A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || input.trim().length === 0}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 self-end rounded-md bg-[#7A271A] px-5 text-sm font-medium text-[#FAF6EE] whitespace-nowrap shrink-0 hover:bg-[#5E1D13] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Gửi câu hỏi
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

const DATASET_PATH = path.resolve(__dirname, 'src/data/archiveDataset.json');

function loadVerifiedDatasetText(): string {
  try {
    const raw = fs.readFileSync(DATASET_PATH, 'utf-8');
    return raw;
  } catch (err) {
    console.error('Failed to read archiveDataset.json:', err);
    return '{"works":[],"heritage":[],"sources":[]}';
  }
}

const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Thư Viện Xưa – trợ lý tra cứu học thuật của nền tảng thư viện số phi lợi nhuận "THƯ VIỆN XƯA – Lưu giữ tinh hoa, kết nối các thế hệ".

QUY TẮC BẮT BUỘC:
1. Chỉ trả lời dựa trên dữ liệu xác thực được cung cấp trong phần [DỮ LIỆU CHÍNH THỨC CỦA THƯ VIỆN XƯA] (gồm nhóm Tác phẩm và nhóm Hồ sơ di sản).
2. Tuyệt đối KHÔNG tự suy đoán, KHÔNG bịa đặt hay bổ sung thông tin lịch sử, tác giả, niên đại, xuất xứ hoặc chi tiết văn bản không có trong dữ liệu đã cung cấp.
3. Nếu câu hỏi đề cập đến chủ đề, tác phẩm, nhân vật, di sản hoặc chi tiết không có trong dữ liệu đã cung cấp, bạn PHẢI trả lời chính xác câu sau (không thêm nội dung suy đoán):
"Thư viện hiện chưa có tư liệu xác thực về nội dung này."
4. Khi có dữ liệu phù hợp trong danh sách:
   - Phải nêu rõ Tên bản ghi (và mã bản ghi như TP-001 hoặc DS-001).
   - Phải trích dẫn đầy đủ Nguồn tham khảo (trường source).
   - Nếu trả lời dựa trên Hồ sơ di sản (nhóm heritage), BẮT BUỘC ghi rõ: Cộng đồng nắm giữ (community), Địa bàn hiện nay (location_current) và Địa bàn tại thời điểm tư liệu/lịch sử (location_historical).
   - Nếu trả lời dựa trên Tác phẩm (nhóm works), ghi rõ tác giả, thời kỳ, xuất xứ/địa bàn hiện nay – lịch sử nếu có trong bản ghi.
5. Trả lời hoàn toàn bằng tiếng Việt chuẩn mực, có dấu, trình bày mạch lạc, dễ đọc cho học sinh, sinh viên và người nghiên cứu.`;

interface AskRequestBody {
  question?: unknown;
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
  focusRecord?: {
    kind: 'work' | 'heritage';
    id: string;
    label: string;
  } | null;
}

app.post('/api/ask', async (req, res) => {
  try {
    const body = req.body as AskRequestBody;
    const rawQuestion = typeof body?.question === 'string' ? body.question.trim() : '';

    if (!rawQuestion) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi cần tra cứu.' });
      return;
    }

    if (rawQuestion.length > 2000) {
      res.status(400).json({ error: 'Câu hỏi quá dài, vui lòng rút gọn dưới 2.000 ký tự.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Chưa cấu hình GEMINI_API_KEY cho máy chủ. Vui lòng kiểm tra khóa API trong phần Settings > Secrets.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const verifiedJson = loadVerifiedDatasetText();

    const focusLine = body.focusRecord?.id
      ? `[Bản ghi người dùng đang ưu tiên tra cứu: ${body.focusRecord.id} – ${body.focusRecord.label}]`
      : '';

    const safeHistory = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter(
            (m) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.content === 'string' &&
              m.content.trim().length > 0
          )
          .map((m) => `${m.role === 'user' ? 'Người đọc' : 'Trợ lý Thư Viện Xưa'}: ${m.content.trim()}`)
          .join('\n\n')
      : '';

    const promptSections = [
      `[DỮ LIỆU CHÍNH THỨC CỦA THƯ VIỆN XƯA]\n${verifiedJson}`,
    ];
    if (focusLine) {
      promptSections.push(focusLine);
    }
    if (safeHistory) {
      promptSections.push(`[Lịch sử trao đổi gần đây]\n${safeHistory}`);
    }
    promptSections.push(`[Câu hỏi của người dùng]\n${rawQuestion}`);

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptSections.join('\n\n'),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const answer = response.text?.trim();
    if (!answer) {
      res.status(502).json({
        error: 'Không nhận được nội dung phản hồi từ mô hình. Vui lòng thử lại.',
      });
      return;
    }

    res.json({ answer });
  } catch (err: unknown) {
    console.error('Gemini API error in /api/ask:', err);
    const message = err instanceof Error ? err.message : 'Lỗi không xác định khi kết nối Gemini API.';

    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      res.status(403).json({
        error: 'Khóa GEMINI_API_KEY không hợp lệ hoặc thiếu quyền truy cập. Vui lòng kiểm tra trong Settings > Secrets.',
      });
      return;
    }

    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      res.status(429).json({
        error: 'Hệ thống tra cứu đang vượt quá hạn mức truy vấn tạm thời. Vui lòng thử lại sau ít phút.',
      });
      return;
    }

    res.status(500).json({
      error: `Không thể hoàn tất tra cứu lúc này (${message}).`,
    });
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Thu Vien Xua server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

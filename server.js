import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;
const apiKey = process.env.GEMINI_API_KEY;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "100kb" }));
app.use(express.static("public"));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 12, standardHeaders: "draft-8", legacyHeaders: false }));

const tasks = {
  summarize: "Hãy tóm tắt văn bản tiếng Việt sau. Giữ lại luận điểm và thông tin quan trọng, viết rõ ràng bằng gạch đầu dòng, không tự thêm dữ kiện.",
  analyze: "Hãy phân tích văn bản tiếng Việt sau theo các mục: chủ đề, mục đích, ý chính, các luận điểm/ý hỗ trợ, từ khóa quan trọng. Chỉ suy luận từ văn bản và ghi rõ nếu điều gì không thể xác định.",
  sentiment: "Hãy phân tích sắc thái/cảm xúc của văn bản tiếng Việt. Cho biết nhãn chính (tích cực, tiêu cực, trung tính hoặc pha trộn), giải thích ngắn gọn bằng dấu hiệu có trong văn bản. Không suy đoán cảm xúc cá nhân của tác giả ngoài bằng chứng.",
  grammar: "Hãy kiểm tra văn bản tiếng Việt về chính tả, ngữ pháp, dấu câu và độ rõ ràng. Trình bày: (1) điểm cần chỉnh, (2) lý do ngắn, (3) phiên bản đề xuất đã chỉnh sửa. Không đổi ý nghĩa gốc.",
  question: "Bạn là trợ lý hỏi đáp tài liệu. Chỉ trả lời dựa trên văn bản được cung cấp. Nếu văn bản không có thông tin để trả lời, hãy nói rõ 'Văn bản chưa cung cấp thông tin này'. Trả lời bằng tiếng Việt, dễ hiểu."
};

app.get("/api/health", (_req, res) => res.json({ ok: true, aiConfigured: Boolean(apiKey) }));

app.post("/api/ai", async (req, res) => {
  try {
    if (!apiKey) return res.status(503).json({ error: "Website chưa được cấu hình API key. Người quản trị cần thêm GEMINI_API_KEY trong phần Environment của máy chủ." });
    const { action, text, question } = req.body ?? {};
    if (!Object.hasOwn(tasks, action)) return res.status(400).json({ error: "Chức năng không hợp lệ." });
    if (typeof text !== "string" || !text.trim()) return res.status(400).json({ error: "Vui lòng nhập văn bản." });
    if (text.length > 18000) return res.status(413).json({ error: "Văn bản vượt quá giới hạn 18.000 ký tự." });
    if (action === "question" && (typeof question !== "string" || !question.trim())) return res.status(400).json({ error: "Vui lòng nhập câu hỏi." });

    const ai = new GoogleGenAI({ apiKey });
    const prompt = action === "question"
      ? `${tasks.question}\n\nVĂN BẢN:\n${text}\n\nCÂU HỎI:\n${String(question).slice(0, 1000)}`
      : `${tasks[action]}\n\nVĂN BẢN:\n${text}`;
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: { temperature: 0.25, maxOutputTokens: 1400 }
    });
    const output = response.text?.trim();
    if (!output) return res.status(502).json({ error: "AI chưa trả về nội dung. Hãy thử lại." });
    res.json({ text: output });
  } catch (err) {
    console.error("AI request failed:", err?.message || err);
    res.status(500).json({ error: "Có lỗi khi kết nối AI. Hãy thử lại sau hoặc kiểm tra cấu hình API key." });
  }
});

app.listen(PORT, () => console.log(`AI Text Smart đang chạy tại cổng ${PORT}`));

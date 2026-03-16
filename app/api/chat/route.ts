import { groq } from '@ai-sdk/groq';
import { streamText } from 'ai';
import { promises as fs } from 'fs'; // Import module đọc file
import path from 'path'; // Import module đường dẫn

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // 1. Lấy đường dẫn và đọc nội dung file data.md
    // Giả sử data.md nằm cùng thư mục hoặc ở root project
    const filePath = path.join(process.cwd(), 'public', 'data.md');
    const MY_DATA = await fs.readFile(filePath, 'utf8');

    // 2. Transform messages (giữ nguyên logic của bạn)
    const transformedMessages = messages.map((msg: any) => {
      if (msg.parts && Array.isArray(msg.parts)) {
        const textContent = msg.parts
          .filter((p: any) => p.type === 'text')
          .map((p: any) => p.text)
          .join('');
        return {
          role: msg.role,
          content: textContent || msg.content || '',
        };
      }
      return {
        role: msg.role,
        content: msg.content || '',
      };
    });

    // 3. Gọi AI với dữ liệu từ file
    const result = await streamText({
      model: groq('llama-3.3-70b-versatile'),
      messages: transformedMessages,
      system: `Bạn là trợ lý AI đóng vai Nam. Hãy trả lời bằng tiếng Việt dựa trên thông tin hồ sơ sau: 
           
           ${MY_DATA}
           
           Phong cách: Trả lời ngắn gọn, lịch sự, xưng là "mình". 
           Nếu người dùng hỏi ngoài phạm vi kinh nghiệm trên, hãy mời họ liên hệ qua email [Email của bạn].`,
      temperature: 0.7,
      maxOutputTokens: 1024,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Lỗi đọc file hoặc stream:', error);
    return new Response(JSON.stringify({ error: "Có lỗi xảy ra khi đọc dữ liệu" }), { status: 500 });
  }
}
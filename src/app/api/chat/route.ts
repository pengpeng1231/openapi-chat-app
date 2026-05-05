import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// 设置为 Edge Runtime 以获得最佳流式传输性能
export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();

  // 提取纯粹的 role 和 content 以满足后端模型验证要求
  const coreMessages = messages.map((m: any) => ({
    role: m.role,
    // 判断是否有多模态 parts，如果没有则回退使用 content
    content: m.parts ? m.parts.map((p: any) => p.text || '').join('') : (m.content || ''),
  }));

  const result = await streamText({
    // model: openai('gpt-3.5-turbo'),
    model: google('gemini-3-flash-preview'),
    system: '你是一个专业的、友好的 AI 助手。你的回答应该简洁、准确且具有启发性。',
    messages: coreMessages,
  });

  return result.toUIMessageStreamResponse();
}

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';

export async function sendMessage(prompt) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey || !/^[\x20-\x7e]+$/.test(apiKey)) {
    throw new Error(
      'VITE_ANTHROPIC_API_KEYが正しく設定されていません。.envファイルに実際のAPIキーを設定し、開発サーバーを再起動してください。',
    );
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Claude APIエラー（${response.status}）: ${errorBody}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text ?? '';
}

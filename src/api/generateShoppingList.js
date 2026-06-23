import { sendMessage } from './anthropicClient';

const CATEGORIES = ['肉類', '野菜類', 'その他'];

function buildPrompt({ recipeNames, people, budget, dislikes, stock }) {
  const recipeList = recipeNames.map((name, i) => `${i + 1}. ${name}`).join('\n');

  return `以下のレシピ名から、${people}人分の材料リストを作成してください。

レシピ:
${recipeList}

苦手な食材（${dislikes || 'なし'}）は除外してください。
冷蔵庫にある食材（${stock || 'なし'}）も除外してください。
材料は「肉類」「野菜類」「その他」の3つに分類してください。
重複している材料はまとめてください。
各材料には、グラム数または個数・量（例：「豚バラ肉 300g」「玉ねぎ 2個」「醤油 大さじ3」）を必ず付けてください。
予算は${budget}円です。

出力は次のJSON形式のみで返してください。説明文や前後のテキストは不要です。
{"肉類": ["材料名 グラム数または個数"], "野菜類": ["材料名 グラム数または個数"], "その他": ["材料名 グラム数または個数"]}`;
}

function parseShoppingListJson(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error('Claudeの応答からJSONを取得できませんでした。');
  }

  const parsed = JSON.parse(match[0]);
  const result = {};
  for (const category of CATEGORIES) {
    result[category] = Array.isArray(parsed[category]) ? parsed[category] : [];
  }
  return result;
}

export async function generateShoppingList({ recipeNames, people, budget, dislikes, stock }) {
  const prompt = buildPrompt({ recipeNames, people, budget, dislikes, stock });
  const text = await sendMessage(prompt);
  return parseShoppingListJson(text);
}

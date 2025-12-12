import { GoogleGenAI } from "@google/genai";

// Ideally, this is injected via process.env.API_KEY, but checking if available.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateItemDescription = async (itemName: string, category: string): Promise<string> => {
  if (!apiKey) {
    // Demo fallback to make the UI interactive without a key
    return `【デモモード】「${itemName}」は${category}として、海辺の時間をもっと楽しくする素晴らしいアイテムです！次の持ち主に大切に使ってもらえるといいですね✨（APIキーを設定すると、AIが詳細な文章を生成します）`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        あなたは環境保護とリサイクルを促進する「BeachShare」というアプリのアシスタントです。
        ユーザーが寄付しようとしているアイテムの名前は「${itemName}」、カテゴリは「${category}」です。
        
        このアイテムが次の持ち主（ビーチの利用者）にとってどれほど魅力的か、
        また海辺でどのように役立つかを、短く魅力的な日本語（100文字程度）で説明文を作成してください。
        絵文字を適度に使用してください。
      `,
    });
    return response.text || "説明文を生成できませんでした。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "申し訳ありません。説明文の生成中にエラーが発生しました。もう一度お試しください。";
  }
};

export const getAssistantChatResponse = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "現在はデモモードのため、AIとの対話機能は制限されています。APIキーを設定することで、環境問題や寄付に関する詳しい相談が可能になります。";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        あなたは「BeachShare」の公式AIアシスタントです。
        BeachShareは、不要になった本やレジャー用品を海辺の施設に寄付するプラットフォームです。
        
        ユーザーからの質問: "${userMessage}"
        
        以下のガイドラインに従って回答してください：
        1. 親しみやすく、丁寧な口調で。
        2. 海洋プラスチック問題や循環型社会の重要性に軽く触れる。
        3. ユーザーが寄付をしたくなるようなポジティブな誘導を行う。
        4. 回答は200文字以内で簡潔に。
      `,
    });
    return response.text || "応答を生成できませんでした。";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "申し訳ありません、現在応答できません。";
  }
};
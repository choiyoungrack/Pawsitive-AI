import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Google GenAI
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API: AI Health Scan
app.post("/api/ai-scan", async (req, res) => {
  try {
    const { imageBase64, mimeType, petInfo, bodyPart, symptoms } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Return realistic mock analysis if API key is not yet set
      return res.json({
        success: true,
        isMock: true,
        analysis: {
          title: bodyPart === "skin" ? "복부 경미한 홍반 및 피지 관찰" : bodyPart === "eye" ? "각막 투명도 정상 / 결막 경미한 충혈" : "치석 1단계 형성 및 잇몸 상태 양호",
          severity: "LOW", // LOW, MEDIUM, HIGH
          severityText: "경미 / 주의 필요",
          summary: "관찰된 부위에서 심각한 병변은 발견되지 않았으나, 건조함이나 부드러운 스케일링 케어가 권장됩니다.",
          observations: [
            "피부 표면 표피층 부드러운 각질 관찰",
            "염증 또는 궤양성 병변 없음",
            "털 빠짐(탈모) 현상 미관찰"
          ],
          recommendations: [
            "약용 샴푸를 사용한 주 1회 미온수 목욕",
            "보습 스프레이 일 2회 도포",
            "3일 이상 긁는 행동 지속 시 수의사 내원 권장"
          ],
          veterinaryNeeded: false,
          confidence: "94.8%",
          scanDate: new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })
        }
      });
    }

    const parts: any[] = [];
    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      parts.push({
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: cleanBase64,
        },
      });
    }

    const promptText = `You are a veterinary AI diagnostic assistant for pet health checks ("Pawsitive AI").
Analyze the pet's condition based on the request:
Pet Name/Breed: ${petInfo?.name || "Buddy"} (${petInfo?.breed || "Golden Retriever"}, ${petInfo?.age || "3y"})
Target Area: ${bodyPart || "General Body"}
Additional Symptoms noted by owner: ${symptoms || "None"}

Provide a structured, compassionate, professional response in JSON format.
Format required:
{
  "title": "short diagnostic heading in Korean (e.g. 복부 피부 경미한 홍반)",
  "severity": "LOW" | "MEDIUM" | "HIGH",
  "severityText": "Korean severity description (e.g. 안전/경미, 주의 필요, 수의사 진료 필요)",
  "summary": "Detailed overall assessment in Korean",
  "observations": ["observation 1 in Korean", "observation 2", "observation 3"],
  "recommendations": ["home care recommendation 1", "recommendation 2", "recommendation 3"],
  "veterinaryNeeded": boolean,
  "confidence": "e.g. 95.2%",
  "scanDate": "today date string"
}`;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text || "{}";
    const analysis = JSON.parse(responseText);

    res.json({
      success: true,
      analysis,
    });
  } catch (error: any) {
    console.error("AI Scan Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "AI Health Scan failed.",
    });
  }
});

// API: AI Daily Insights & Recommendations
app.post("/api/ai-insights", async (req, res) => {
  try {
    const { petName, breed, tone, loveScore, lastScan, healthStats } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        success: true,
        insights: [
          "오늘 날씨가 다소 건조합니다. 산책 후 발바닥 수분 보습 밤을 발라주시면 습진 예방에 도움이 됩니다.",
          "버디의 사랑 지수가 90점이에요! 지능형 노즈워크 파즐 토이를 함께하면 스트레스 해소 효과가 뛰어납니다.",
          "심장사상충 예방약 투여 예정일이 3일 남았습니다. 미리 일정을 체크해 주세요!"
        ]
      });
    }

    const tonePrompt = tone === "dog" 
      ? "Write in the voice of a loving, playful pet dog speaking to their owner (e.g., '주인님! 오늘 날씨 넘 좋아요~')."
      : "Write in a precise, warm, expert veterinary perspective in Korean.";

    const prompt = `Generate 3 actionable, personalized daily care tips/insights for a pet named ${petName || "Buddy"} (${breed || "Golden Retriever"}).
Love score: ${loveScore || 90}/100. Tone instruction: ${tonePrompt}.
Return a JSON array of 3 string items in Korean.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const insights = JSON.parse(response.text || "[]");
    res.json({ success: true, insights });
  } catch (err: any) {
    res.json({
      success: true,
      insights: [
        "오늘 산책 시 수분 섭취를 꼼꼼히 챙겨주세요!",
        "최근 피부 스캔 결과 소형 보습 케어가 추천됩니다.",
        "사랑 지수가 높아 반려견의 유대감이 최고조입니다!"
      ]
    });
  }
});

// Serve frontend in dev / prod
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

setupServer();

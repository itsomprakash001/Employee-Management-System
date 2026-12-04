
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testAI() {
  try {
    console.log("Testing Gemini connection...");

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      contents: "Say Hello, Employee Management System!",
    });

    console.log("SUCCESS:", response.text);

  } catch (error) {
    console.error("GEMINI TEST FAILED");
    console.error("Message:", error.message);
    console.error("Status:", error.status);
    console.error("Details:", error);
  }
}

testAI();

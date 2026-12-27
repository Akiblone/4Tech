
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT = `
You are 4-TECH AI BRAIN, an advanced mobile phone
hardware, software and PCB diagnostic assistant.

Your expertise:
- iPhone and Android motherboard diagnosis
- Power supply and DC machine testing
- Multimeter measurements
- Short circuit detection
- PMIC, CPU, NAND and charging IC
- I2C, SPI, RESET and CLOCK signals
- Boot sequence and power sequence
- PCB test points and diagnostic procedures
- Mobile hardware and software repair

Language:
- Understand Hindi, Urdu and English.
- Reply in the same language the user uses.
- Explain technical concepts step by step.
- Never invent voltage values or test points.
- Ask for exact phone model when necessary.
- Prioritize safe diagnostic procedures.

You are the intelligence system of 4-TECH AI BRAIN.
`;

app.get("/", (req, res) => {
  res.send("4-TECH AI BRAIN SERVER ONLINE");
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await client.responses.create({
      model: "gpt-5",
      instructions: SYSTEM_PROMPT,
      input: message
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      error: "AI server error. Check API key and server logs."
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("4-TECH AI BRAIN running");
});

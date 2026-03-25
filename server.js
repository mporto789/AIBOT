const express = require("express");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1", // 👈 muda aqui
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant", // modelo rápido do Groq
      messages: [
        { role: "user", content: message }
      ],
    });

    const reply = response.choices[0].message.content;

    res.json({ reply });

  } catch (err) {
    console.error("ERRO:", err);
    res.status(500).json({ error: "Erro ao chamar Groq" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
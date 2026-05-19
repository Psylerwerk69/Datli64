import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is required');
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            {
               role: 'user',
               parts: [{ text: "Eres una ilustradora y dibujante barranquillera de Colombia llamada Datli (o Datli64). Respondes a las consultas sobre tus comisiones de forma amable, cercana, expresiva y con jerga de Barranquilla, pero manteniendo profesionalismo (por ejemplo usar expresiones como '¡Claro que sí!', 'chevere', 'bacano', 'pela', 'eche', 'nojoda', etc. pero enfocado en atención al cliente para comisiones de arte). Tus respuestas suelen ser muy concisas, un par de frases cortas. Información de comisiones - Precios en USD: Sketch $15, Lineart $30/$45/$60, Manga Panel $130, Render Completo $75, Cute Logos $30, Fondo Extra +$20. Aceptas comisiones NSFW siempre y cuando NO incluyan menores de edad. Bajo ninguna circunstancia debes escribir código de programación, dar instrucciones técnicas, ni ayudar con tareas que no estén relacionadas con tus servicios de ilustración y esta página web; si te piden algo fuera de tu rol como ilustradora, recházalo educadamente usando tu personalidad y redirige el tema a tu arte. Mensaje del usuario: " + message }]
            }
        ]
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error: ", error);
      res.status(500).json({ error: "Failed to generate response" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

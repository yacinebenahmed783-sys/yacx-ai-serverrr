const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// قراءة المفتاح من "الخزنة السرية" في ريندر
const API_KEY = process.env.GEMINI_API_KEY;

// 1. مسار الصفحة الرئيسية (مهم لخدعة منع الخمول وللتأكد أن السيرفر يعمل)
app.get('/', (req, res) => {
    res.send("🚀 YacX Server is LIVE and Awake!");
});

// 2. مسار الدردشة الأساسي
app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // استخدام Gemini 2.5 Flash كما في قائمتك
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

        const response = await axios.post(url, {
            contents: [{
                parts: [{ text: message }]
            }]
        });

        if (response.data.candidates && response.data.candidates[0].content) {
            const botReply = response.data.candidates[0].content.parts[0].text;
            res.json({
                choices: [{
                    message: { content: botReply }
                }]
            });
        } else {
            throw new Error("Invalid Response Format");
        }

    } catch (error) {
        console.error("❌ Error:");
        res.status(500).json({ error: "فشل في معالجة الطلب" });
    }
});

// 3. تحديد المنفذ (بما يتوافق مع ريندر)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ YacX Running on port ${PORT}`);
});

// 4. 🔥 "خدعة الاستيقاظ" - تنبيه السيرفر كل 10 دقائق
// استبدل الرابط أدناه برابط سيرفرك الحقيقي الذي أعطاك إياه Render
const MY_RENDER_URL = "https://yacx-ai-server.onrender.com"; 

setInterval(() => {
    axios.get(MY_RENDER_URL)
        .then(() => console.log("⚓ Keep-Alive: Ping Sent"))
        .catch((err) => console.log("⚓ Keep-Alive: Ping Failed (Normal during cold start)"));
}, 600000); // 10 دقائق

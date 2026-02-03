const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// مفتاحك الأسطوري الذي يدعم Gemini 2.5
const API_KEY = "AIzaSyCsFdniCCYR4TGZbGRgXpzxFAWsJSOuMyg";

app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;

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
            throw new Error("تنسيق رد غير متوقع");
        }

    } catch (error) {
        console.error("❌ خطأ في السيرفر:");
        if (error.response) {
            console.error(error.response.data);
        } else {
            console.error(error.message);
        }
        res.status(500).json({ error: "فشل في جلب الرد" });
    }
});

// التعديل المهم لـ Render:
// نستخدم PORT الذي يوفره Render أو 3000 كبديل محلي
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n====================================`);
    console.log(`🚀 YacX Server Clean & Ready!`);
    console.log(`📡 Listening on Port: ${PORT}`);
    console.log(`🧠 Engine: Gemini 2.5 Flash`);
    console.log(`====================================\n`);
});
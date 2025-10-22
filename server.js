import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import path from "path";
dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static(path.resolve(".")));
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
app.post("/api/chat", async (req, res) => {
    const {message} = req.body;
    if(!message) return res.status(400).json({error:"Missing message"});
    try {
        const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${OPENROUTER_API_KEY}`
            },
            body:JSON.stringify({
                model:"google/gemini-2.0-flash-exp:free",
                messages:[{role:"user",content:message}]
            })
        });
        const j = await r.json();
        const reply = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || "No reply";
        res.json({reply});
    } catch(e){res.json({error:e.message});}
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`Server running on port ${port}`));

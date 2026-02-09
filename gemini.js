const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const genAI = new GoogleGenerativeAI(process.env.GENERATIVE_AI_API);

const model=genAI.getGenerativeModel({model:"gemini-2.5-flash"});

async function askGemini(message){
    const result=await model.generateContent(message);
    return result.response.text();
}

module.exports={askGemini};



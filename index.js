const express=require("express");
const app=express();
const {askGemini}=require("./gemini.js");
app.use(express.json());



app.get("/",(req,res)=>{
    res.send("hello world");
})

app.post("/chat",async(req,res)=>{
    try{const message=req.body.message;
    const response=await askGemini(message);
    res.json({response});}
    catch(err){
        console.error(err);
        res.status(500).json({error:"Gemini fail"});
    }

});


app.listen(4000);
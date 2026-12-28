import express from "express";
import sum from "./sum.js";

const app=express();
const PORT=8000;

app.listen(PORT,()=>{
    console.log(`server is listening on port ${8000}`);
})


app.get("/home",async(req,res)=>{
    res.json({
        msg:"hello guyz"
    })
})

app.get("/getsum/:a/:b",async(req,res)=>{
    const {a,b}=req.params;
    res.json({
        sum: sum(parseInt(a),parseInt(b))
    });
})
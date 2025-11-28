const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// GET
app.get("/api/hello",(req,res)=>res.json({message:"Hello from NodeJS API!"}));

// SET
app.post("/api/send",(req,res)=>res.json({status:"OK",received:req.body}));


app.listen(3000,()=>console.log("API on http://localhost:3000"));
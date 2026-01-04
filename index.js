import express from "express"
import cors from 'cors';
import mongoConnection from "./Db.js";
import exproute from './routes/expenseRoute.js'
const app=express();

//midleware
app.use(express.json())
app.use(cors())
mongoConnection();
app.get('/test',(req,res)=>{
    res.send("Hi I am Backend")
})
const port=6100;
app.use('/expense',exproute)
app.listen(port,()=>{
    console.log("Backend is running on port"+port)
})
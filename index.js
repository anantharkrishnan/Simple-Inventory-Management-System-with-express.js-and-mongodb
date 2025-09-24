import express from "express"
import dotenv from "dotenv"
import itemRouter from "./routes/itemRouter.js"
import { statuscodes } from "./helpers/itemHelper.js";
import { logger } from "./middlewares/logger.js";
import { notFound } from "./middlewares/notFound.js";
import { connectDatabase } from "./config/connectDatabase.js";

dotenv.config()
connectDatabase()
const app = express();

 app.use(express.json())



 app.use(logger);
app.get("/",(req,res)=>{
    res.send("Inventory API is Running")
})
app.get("/health",(req,res)=>{
     const status= statuscodes.find((item)=>item.code===200)
    return res.status(status.code).json({success:true,message:`server is healthy ${status.message}`})
})
app.use("/api/items",itemRouter)
 
 app.use(notFound)

app.listen(process.env.PORT,()=>{
    console.log(`server is running on http://localhost:${process.env.PORT}`);
    
})
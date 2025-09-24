import { statuscodes } from "../helpers/itemHelper.js"

export const notFound=(req,res)=>{
    const status=statuscodes.find((item)=>item.code===404)
    res.status(status.code).json({success:false,message:`route not found ${status.message}`})
}
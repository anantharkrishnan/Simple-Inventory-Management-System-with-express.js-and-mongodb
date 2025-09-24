import { statuscodes } from "../helpers/itemHelper.js"
import { createItemservice,getAllItemsService } from "../service/itemService.js"

export const createItem=async(req,res)=>{
    try {
        
    
const {name,quantity,price}=req.body
const response=await createItemservice(req.body)

if(!response.success){
    const status=statuscodes.find((item)=>item.code===500)
    return res.status(status.code).json({success:false,message:"item creation failed", error:response.error})
}
const status=statuscodes.find((item)=>item.code===201)
res.status(status.code).json({success:true,item:response.item,message:status.message})

}
catch (error) {
         const status=statuscodes.find((item)=>item.code===500)
    return res.status(status.code).json({success:false,message:status.message})
    
    }}

    export const getAllItems=async(req,res)=>{
        try {
            const items= await getAllItemsService()

            if(!items.success){
                 const status=statuscodes.find((item)=>item.code===500)
    return res.status(status.code).json({success:false,error:items.error,message:`no items found${status.message}`})
            }

          if(!items||items.allItems.length===0){
            const status=statuscodes.find((item)=>item.code===404)
    return res.status(status.code).json({success:false,error:items.error,message:`no items found${status.message}`})
          }
          const status=statuscodes.find((item)=>item.code===200)
          res.status(status.code).json({success:true,message:"items fetched succesfully",quantity:items.allItems.length,data:items.allItems})
        } 
        catch (error) {
            console.log(error);
            
             const status=statuscodes.find((item)=>item.code===500)
             res.status(status.code).json({success:false,message:`getAllItems:${status.message}`})
            }
        }
    
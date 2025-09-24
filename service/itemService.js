import Item from "../models/itemModel.js";

export const createItemservice=async(itemDetails)=>{

    try {
        const item= new Item(itemDetails)
        await item.save()
        return{success:true,item}

        
    } catch (error) {
        console.log(error);
        return {success:false,message:error.message}
        
    }

}

export const getAllItemsService = async()=>{

   try {
    const allItems=await Item.find()
    return{success:true,allItems}

    
   } catch (error) {
    return {succes:false,error:error.message}
   }

}
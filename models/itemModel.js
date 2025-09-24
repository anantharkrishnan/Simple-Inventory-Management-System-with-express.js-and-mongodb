import mongoose from "mongoose"

const{Schema,model}=mongoose

const itemSchema=Schema({
  name: {type:String,required:true},
  quantity:{type:Number,required:true},
  price:{type:Number,required:true},

},{timestamp:true})

const Item=model("item",itemSchema)
export default Item

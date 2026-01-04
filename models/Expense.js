import mongoose from "mongoose";
const {Schema}=mongoose;
const expense=new Schema({
    title:{
        type:String
    },
    amount:{
        type:Number
    },
    category:{
        type:String
    }
},
{
timestamps:true, //This will automatically add time
})
export default mongoose.model("Exp",expense)
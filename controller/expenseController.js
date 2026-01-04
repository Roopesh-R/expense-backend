import Expense from "../models/Expense.js";
//CRUD-> Create, Retrieve, Update, Delete
export const createExpense=async(req,res)=>{
    try {
        const {title,amount,category}= req.body;
        const newExpense=await Expense.create({
            title:title,
            amount:amount,
            category:category
        })
        res.json({
            message:"Data inserted successfully",
            success:true,
            data:newExpense
        })
        // console.log( res.json)
    } catch (error) {
        res.json({
            message:"Internal Server ERROR",
            success:false
        })
    }
}
export const displayData=async(req,res)=>{
    try {
        const expdata=await Expense.find();
        res.json({
            message:"I recived data",
            success:true,
            data:expdata
        })
    } catch (error) {
        res.json({
            message:"ERROR!!!!!",
            success:false
        })
    }
}
export const singleView=async(req,res)=>{
    try {
        const id=req.params.id;
        const user=await Expense.findById(id)
        res.json({
            success:true,
            message:"I got data",
            data:user
        })
    } catch (error) {
        res.json({
            message:"ERROR!!!!!",
            success:false
        })
    }
}

export const deleteData=async(req,res)=>{
    try {
        const id=req.params.id;
        const dlt=await Expense.findByIdAndDelete(id)
        res.json({
            success:true,
            message:"Data deleted",
        })
    } catch (error) {
        res.json({
            message:error,
            success:false
        })
    }
}

export const updateData=async(req,res)=>{
    try {
        const id=req.params.id;
        const {title,amount,category}= req.body;
        const newData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
        res.json({
            success:true,
            message:"Data updated successfully"
        })
    } catch (error) {
        console.log(error);
        res.json({
            message:error,
            success:false
        })
    }
}
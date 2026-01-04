import express from 'express';
import { createExpense, deleteData, displayData, singleView, updateData } from "../controller/expenseController.js";
//instance
const route=express.Router();
//routes
//instance.HttpMethod('path',handler)
route.post('/add',createExpense);
route.get('/view',displayData);
route.get('/single/:id',singleView)
route.delete('/delete/:id',deleteData)
route.put('/update/:id',updateData)
export default route;
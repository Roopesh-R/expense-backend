import mongoose from "mongoose";
const mongo_URL="mongodb+srv://roopeshgowda2468_db_user:agmt@cluster0.l37bhfo.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection=mongoose.connect(mongo_URL)
        console.log("Database Connected")
    } catch (error) {
        // console.log("Eroor in DB")
        console.log(error)
    }
}
export default mongoConnection;
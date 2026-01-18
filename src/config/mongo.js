import mongoose from "mongoose";
const DBConnect=()=>{
    try {
        mongoose.connect(process.env.MONGO_URI,()=>{
            console.log("MongoDB Connected")
        })
    } catch (error) {
        console.log("MongoDB Connection Error",error)
    }
}
export default DBConnect    
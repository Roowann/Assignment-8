import mongoose from "mongoose";



const checkConnection= async()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/Assignment8")
    .then(()=>{
        console.log("DB Connected Successfully");
    })
    .catch((error)=>{
        console.log("DB Connection Failed",error);  
    })
}


export default checkConnection
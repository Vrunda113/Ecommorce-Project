import mongoose from "mongoose";
import colors from "colors"


const connectdb =async ()=>{
    try{

        const conn=await mongoose.connect(process.env.MONGO_URL);
        console.log("Connectd succesfully to"+conn.connection.host);

    }catch(error){
        console.log("error"+error);
    };
    
}

export default connectdb;
import mongoose from "mongoose"

export const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MONGOB Connnected Successfully");
    }catch(error){
        console.error("Error connecting to Mongodb",error);
        process.exit(1); //exit the process with failure
    }
}



/**
 * Database :
 * h6ilOxfOe3Rmafsm
 * mongodb+srv://mdaryawirawan_db_user:h6ilOxfOe3Rmafsm@cluster0.sbrookc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
 * 
 */
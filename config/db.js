import mongoose from "mongoose"


export const connectDb = async(url)=>{
    try{
        await mongoose.connect(url, {
            serverSelectionTimeoutMS: 10000, // waits 10s before failing
            
        })

        console.log("MongoDb Connected");

    }
    catch(err)
    {
        console.error("mongo connection error", err) ; //full  error object
        process.exit(1);

    }
}
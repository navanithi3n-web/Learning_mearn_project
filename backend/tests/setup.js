import mongoose from "mongoose";
// connect to test database
export const connectTestDB=async()=>
{
    const mongoURI =process.env.MONGO_URI;

    if(!mongoURI)
    {
        throw new Error("Mongo_URI is missing");
    }
    await mongoose.connect(mongoURI,{
        serverSelectionTimeoutMS:10000
    });
    console.log("Test database connected");
};
// clear test data  .
export const clearTestDB = async ()=>
{
    await mongoose.connection.dropDatabase();
}
export const closeTestDB = async ()=>
{
    await mongoose.disconnect();
   console.log("Test database disconnect")
}

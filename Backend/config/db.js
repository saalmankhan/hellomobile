import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const ConnectDb = async()=> {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDb connect successfully!")
    } catch (error) {
        console.log("MongoDb connection failed!", error.message)
        process.exit(1);
    }
}

export default ConnectDb
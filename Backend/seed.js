import dotenv from "dotenv";
dotenv.config(); 
import bcrypt from "bcryptjs";
import ConnectDb from "./config/db.js";
import User from "./models/userModel.js";

const register = async () => {
  try {
    await ConnectDb(); 
    
    const hashedPassword = await bcrypt.hash("admin", 10);
    
    const existing = await User.findOne({ email: "admin@gmail.com" });
    if (existing) {
      console.log("Admin pehle se maujood hai!");
      process.exit(0);
    }

    await User.create({
      name: "admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      address: "G-9 Islamabad",
      role: "admin",
    });

    console.log("Mubarak ho! Admin user ban gaya hai.");
    process.exit(0); 
  } catch (error) {
    console.error("Error aa gaya:", error.message);
    process.exit(1);
  }
};

register();
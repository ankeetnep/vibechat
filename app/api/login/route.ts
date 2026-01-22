
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs"
import mongoose from "mongoose";
import User from "../../../models/User";

const MongoApi = process.env.MongoApi!;
const connectMongo = async () => {
    if (mongoose.connection.readyState === 1) return
    await mongoose.connect(MongoApi)
}
export async function POST(req: NextRequest) {
    await connectMongo()
    try {
        const { gmail, password } = await req.json();
        if (!gmail || !password) {
            return NextResponse.json({ message: "Please enter a vaild gmail or password", success: false }, { status: 400 })
        }
        const user = await User.findOne({ gmail })
        if (!user) {
            return NextResponse.json({ message: "Cannot find the user", success: false}, { status: 404 })
        }
        let isMatchPass = false
        if(user.password.startsWith("$2b$")){
            isMatchPass = await bcrypt.compare(password,user.password)
        }else{
            isMatchPass=password===user.password
        
        if(isMatchPass){
            user.password=await bcrypt.hash(password,10)
            await user.save()
        }
    }
        if(!isMatchPass){
            return NextResponse.json({ message: "Invalid password",success:false
            })
        }
        const fullUserData = await User.findById(user._id).select("-password")
        return NextResponse.json({ success: true, message: "Login successfully", users:fullUserData}, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: "Cannot find user", success: false }, { status: 500 })
    }
}
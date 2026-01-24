import mongoose from "mongoose"
import { NextResponse, NextRequest } from "next/server"
import User from "../../../models/User";
import jwt from "jsonwebtoken"
import { getUserIdFromRequest } from "../../../lib/auth";

const MongoApi = process.env.MONGO_URI as string;
if (!MongoApi) throw new Error("Dont have mongo api key")
const SECRET_KEY = process.env.JWT_SECRET as string;
if (!SECRET_KEY) throw new Error("Donot have secret key")

const connectMongo = async () => {
    if (mongoose.connection.readyState === 1) return
    await mongoose.connect(MongoApi)
}
export async function POST(req: NextRequest) {
    await connectMongo()
    try {
        const body = await req.json()
        const { name, surname, dob } = body
        if (!name || !surname || !dob) {
            return NextResponse.json({ message: "Invalid data" }, { status: 401 })
        }
        let userId = getUserIdFromRequest(req)
        let user;
        let token: null | string = null

        //if there is already a userId only update
        if (userId) {
            user = await User.findByIdAndUpdate(userId, {
                name,
                surname,
                dob,
                currentStep: 2
            },
                { new: true }
        )
            if (!user) {
                // it says if there is user ID but cannot find user I need to delete the cookies
                const res = NextResponse.json({currentStep:1})
                res.cookies.delete("cookie")
                return res
            }
        } else {
            user = await User.create({
                name,
                surname,
                dob,
                currentStep: 2,
                status: "draft"
            })
            token = jwt.sign({ id: user._id.toString() }, SECRET_KEY, { expiresIn: "7d" })
        }
        const res = NextResponse.json({ message: "Step completed", currentStep: user.currentStep })

        if (token) {
            res.cookies.set("cookie", token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 24 * 7,
            })
        }
        return res
    } catch (error: any) {
        return NextResponse.json({ message: "Error having from backend" })
    }
}
export async function GET(req: NextRequest) {
    await connectMongo()
    try {
        const userId = getUserIdFromRequest(req)
        console.log("This is userId",req.cookies.get("cookie")?.value)
        console.log(userId)

        //No token → start from step 1
        if (!userId) {
            return NextResponse.json({ currentStep: 1 })
        }
        const user = await User.findById(userId)

        // Invalid token / user deleted
        if (!user) {
        const res = NextResponse.json({currentStep:1})
        res.cookies.delete("cookie")
        return res
        }
        // Valid token + user
        return NextResponse.json({
            currentStep: user.currentStep,
            user: {
                name: user.name,
                surname: user.surname,
                dob: user.dob,
                userNumber: user.userNumber,
                gmail: user.gmail,
                avatar: user.avatar,
                status: user.status,
            },
        })
    } catch (error) {
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        )
    }
}
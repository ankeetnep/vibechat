
export const runtime = "nodejs";

import { NextResponse, NextRequest } from "next/server";
import User from "../../../models/User";
import mongoose from "mongoose";
import cloudinary from "../../../lib/cloudinary";
import { getUserIdFromRequest } from "../../../lib/auth";
import bcrypt from "bcryptjs"

const MONGO_URI = process.env.MONGO_URI!;

const connectMongo = async () => {
        if (mongoose.connection.readyState === 1) return
        await mongoose.connect(MONGO_URI);
}
export async function PUT(req: NextRequest) {
        await connectMongo();
        try {
                const contentType = req.headers.get("content-type") || "";
                const userId = getUserIdFromRequest(req)
                if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
                        return NextResponse.json({ message: "Invalid or missing" }, { status: 400 })
                }
                const user = await User.findById(userId)
                if (!user) {
                        return NextResponse.json({ message: "No user found " }, { status: 404 })
                }

                //image format
                if (contentType?.startsWith("multipart/form-data")) {
                        if (user.currentStep !== 4) {
                                return NextResponse.json({ message: "Invalud steps are taken" })
                        }
                        const formData = await req.formData();
                        const file = formData.get("file")
                        if (!file || typeof file !== "string") {
                                return NextResponse.json({ message: "File must be in string" })
                        }

                        if (!file) {
                                return NextResponse.json({ message: "file missing" },
                                        { status: 400 });
                        }
                        const buffer = Buffer.from(await file.arrayBuffer())
                        const uploadResult: any = await new Promise((resolve, reject) => {
                                const stream = cloudinary.uploader.upload_stream(
                                        { folder: "user-avatars" }, (error, result) => {
                                                if (error) return reject(error)
                                                resolve(result);
                                        });
                                stream.end(buffer);
                        });
                        user.avatar = uploadResult.secure_url;
                        user.currentStep = 5;
                        user.status = "completed";
                        await user.save();

                        return NextResponse.json({ message: "Avatar uploded", currentStep: user.currentStep, avatar: user.avatar })

                        ////.this for string data only
                } else if (contentType?.startsWith("application/json")) {
                        if (user.currentStep < 2) {
                                return NextResponse.json({ message: "Complete previous step." })
                        }
                        let body: any = null
                        try {
                                body = await req.json()
                        } catch (error) {
                                return NextResponse.json({ message: 'Invalid emplty json', error })
                        }
                        if (!body || Object.keys(body).length === 0) {
                                return NextResponse.json({ message: "There is no body" })
                        }
                        let allowedFields: string[] = [""]
                        if (user.currentStep === 2)
                                allowedFields = ["userNumber"]
                        if (user.currentStep === 3)
                                allowedFields = ["gmail", "password"]

                        const updateData: any = {};
                        allowedFields.forEach((key) => {
                                if (body[key] !== undefined) updateData[key] = body[key];
                        });
                        if (Object.keys(updateData).length === 0) {
                                return NextResponse.json({ message: "No valid fields to update" }, { status: 400 });
                        }
                        if ("password" in updateData) {
                                if (!updateData.password || updateData.password.trim() === "") {
                                        return NextResponse.json({ message: "Password is required" }, { status: 400 })
                                }
                                updateData.password = await bcrypt.hash(updateData.password, 10)
                        }
                        if (user.currentStep === 2) {
                                if (body.userNumber && body.userNumber.trim() !== "") {
                                        updateData.userNumber = body.userNumber.trim();
                                        updateData.currentStep = 3;
                                } else {
                                        return NextResponse.json({ message: "Mobile number required" }, { status: 400 });
                                }
                        }
                        // after User // Number
                        if (user.currentStep === 3) {
                                if (!updateData.gmail || !updateData.password) {
                                        return NextResponse.json({ message: "Field is required" })
                                }
                                updateData.currentStep = 4; // after Gmail + Password
                        }
                        const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });

                        if (!updatedUser) {
                                return NextResponse.json({ message: "User not found" }, { status: 404 })
                        }
                        return NextResponse.json({
                                message: "Data updated", currentStep: updatedUser?.currentStep,
                                user: {
                                        userNumber: updatedUser.userNumber,
                                        gmail: updatedUser.gmail,
                                        status: updatedUser.status
                                }
                        });
                } else {
                        return NextResponse.json({ message: "unsupported file" }, { status: 400 })
                }
        } catch (error: any) {
                return NextResponse.json({ message: "Server error", error: error.message },
                        { status: 500 }
                );
        }
}

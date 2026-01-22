
"use client"

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Page = () => {
    const router = useRouter()
    const [file, setFile] = useState<File | null>(null)
    const [preview, setPreview] = useState<null|string>("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const havefile = e.target.files?.[0]
        if(!havefile) return
        setFile(havefile)
        setPreview(URL.createObjectURL(havefile))
    }
    const handleSaved = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        if (!file) {
            toast.error("Please upload a picture")
            return
        }
        try {
            const formData = new FormData()
            formData.append("file", file!)
            formData.append("status","complete")
            formData.append("currentStep","5")
            const res = await fetch("/api/userDataPut", {
                method: "PUT",
                body: formData,
                credentials: "include"
            })
            let data=null
            const text =await res.text()

                try{
                    data = JSON.parse(text)
                }catch(error){
                    console.log(error)
                }
            if (!res.ok) {
                toast.error(data?.message || "Error while uploading photo")
                return
            }
            toast.success(data?.message || "Successfully uploaded")
            router.push("/")
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong")
        }
    }
    return (
        <>
            <div className="flex justify-center items-center flex-col w-full md:min-h-screen">
                <div>
                    <h1 className="text-lg font-semibold text-gray-500 mb-1">Add a profile picture</h1>
                    <p className="text-sm font-bold text-gray-400">Add a profile picture so your friends can know you.</p>
                </div>
                <div className="relative mb-6">
                    <div className="w-36 h-36 rounded-full flex justify-center items-center overflow-hidden">
                        {
                            preview &&
                            <img src={preview} alt="Preview" className="w-full h-full" />
                        }
                    </div>
                    <label className="cursor-pointer">
                        <input type="file" accept="image/*" className="hidden" onChange={handleChange} />
                        <div className="w-40 h-10 bg-blue-500 px-3 py-3 rounded-2xl text-white flex items-center justify-center">Upload a picture</div>
                    </label>
                </div>
                <div className="absolute bottom-1 flex flex-col">
                    <button className={`rounded-2xl text-white px-2 py-2 ${file ? "bg-blue-500" : "bg-gray-500 cursor-not-allowed"}`} onClick={handleSaved}type="button">Save</button>
                    <button className="bg-transparent border-2 border-blue px-2 py-2 rounded-2xl">Not now</button>
                </div>
            </div>
        </>
    )
}
export default Page;

"use client"

import { useRouter } from "next/navigation"
import React from "react"
import { useState } from "react"
import toast from "react-hot-toast"

interface Data {
    gmail: string,
    password: string
}

const Form = () => {
    const [data, setData] = useState<Data>({
        gmail: "",
        password: ""
    })
    const router = useRouter()
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }
    const handleLogin = async () => {
        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ gmail: data.gmail, password: data.password })
            })
            let result = null
            const contentType = res.headers.get("content-type")
            if (contentType && contentType.includes("application/json")) {
                result = await res.json()
            } else {
                throw new Error("Cannot get data")
            }
            if (result.success) {
                toast.success(result.message)
                router.push("/dashboard")
            } else {
                toast.error("Please enter valid gmail or password")
                navigator.vibrate(200)
            }
        } catch (error: any) {
            toast.error(error.message)
        }
    }
    const handleNew = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        router.push("/newacc")
    }
    return (
        <>
            <div className="flex justify-center items-center h-screen flex-col">
                <div className="flex flex-col gap-3">
                    <input type="email" className="bg-transparent border border-black rounded-2xl px-3 py-3" placeholder="Enter your email" required name="gmail" onChange={handleChange} value={data.gmail} />
                    <input type="password" className="bg-transparent border border-black rounded-2xl px-3 py-3" placeholder="Enter your value" required name="password" onChange={handleChange} value={data.password} />
                    <button className="bg-blue-500 px-3 py-3 rounded-2xl text-white" onClick={handleLogin}>Login</button>
                    <button className="absolute text-black bottom-7 border-2 border-blue-500 bg-transparent rounded-2xl px-3 py-3 hover:bg-blue-500" onClick={handleNew}>Create a new account</button>
                </div>
            </div>
        </>
    )
}

export default Form;
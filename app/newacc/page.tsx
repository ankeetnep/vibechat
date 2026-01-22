"use client"

import { useRouter} from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

interface Data {
    name: string,
    surname: string,
    dob: string
}
const Page = () => {
    const [data, setData] = useState<Data>({
        name: "",
        surname: "",
        dob: ''
    })
    const [loading, setLoading] = useState<boolean>(false)
    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setData(prev => ({ ...prev, [name]: value }))
    }
    const handleNext = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!data.name || !data.surname || !data.dob) {
            toast.error("Please fill all the details")
            return
        }
        setLoading(true)
        try {
        
            const res = await fetch("/api/userdata", {
                method: "POST",
                headers: { "Content-Type": "application/json"
                 },
                body: JSON.stringify({
                    name: data.name,
                    surname: data.surname,
                    dob: data.dob,
                }),
                credentials: "include"
            })
            const result = await res.json()
            if (res.ok) {
                toast.success("User data saved")
                router.push("/newacc/1/userNumber")
            } else {
                toast.error(result.message || "Error saving data")
            }
        } catch (error) {
            toast.error(`Error: ${error}`)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="flex justify-center items-center md:h-screen">
            <form onSubmit={handleNext} className="flex flex-col gap-4 p-5 border rounded-2xl w-[350px] md:w-[450px]">
                <label className="font-bold text-2xl">What's your name?</label>
                <div className="flex gap-3">
                    <input type="text"
                        placeholder="Enter your name"
                        required
                        className="border-2 border-gray-300 rounded-2xl px-3 py-2 w-1/2"
                        value={data.name} name="name" onChange={handleChange} />
                    <input type="text"
                        placeholder="Enter your surname"
                        className="border-2 border-gray-300 rounded-2xl px-3 py-2 w-1/2"
                        value={data.surname} name="surname"
                        onChange={handleChange} required />
                </div>
                <label className="font-bold text-2xl">What's your date of birth?</label>
                <p>Choose your date of birth. Why do you need to provide date of birth?</p>
                <input type="date" placeholder="Date of birth" name="dob"
                    className="border-1 border-gray-500 px-2 py-3"
                    onChange={handleChange} value={data.dob} required />
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-3 rounded-2xl">
                    {loading ? "Loading..." : "Next"}
                </button>
            </form>
        </div>
    )
}
export default Page;
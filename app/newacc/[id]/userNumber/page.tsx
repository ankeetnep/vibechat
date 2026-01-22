
"use client"
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Page = () => {
    const [userNumber, setUserNumber] = useState<string>("")
    const [loading,setLoading]=useState<boolean>(false)
    const router = useRouter()

    const handleNext = async(e: React.MouseEvent<HTMLButtonElement>) => {
        setLoading(true)
        e.preventDefault()
        if(!userNumber){
        toast.error("Please fill the details")
        setLoading(false)
        return
        }
        try{
            const res = await fetch("/api/userDataPut",{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json",
                },
                body:JSON.stringify({userNumber}),
                credentials: "include"
            })
            const data = await res.json()
            if(!res.ok){
                toast.error(data.message)
                return
            }
            toast.success("Mobile number submitted")
            router.push("/newacc/1/loginData")
    }catch(error){
            alert(error)
        }
    }
    return (
        <>
            <div className="flex justify-center items-center  md:h-screen">
                <form action="" className="flex flex-col w-[350px] gap-2">
                    <h1 className="text-2xl font-bold">What's your mobile number? </h1>
                    <p>Enter your mobile number which you be contacted.</p>
                    <input type="number" placeholder="Enter your mobile number" required className="border-2 border-gray rounded-2xl px-3 py-3" value={userNumber} onChange={(e)=> setUserNumber(e.target.value)}/>
                    <button className="bg-blue-500 text-white rounded-2xl px-3 py-3 " onClick={handleNext} type="button">{loading ? "Loading...":"Next"}</button>
                </form>
            </div>
        </>
    )
}
export default Page;
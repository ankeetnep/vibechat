
"use client"
import { useState } from "react"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

interface Data {
    gmail: string,
    password: string
}
const Page = () => {
    const router = useRouter()
    const [data, setData] = useState<Data>({
        gmail: "",
        password: ""
    })
    const [placeholder, setPlaceholder] = useState<string>("")
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })

        if (name === "password") {
            if (value.length > 0 && value.length < 6) {
                setPlaceholder("Please enter valid password")
            } else {
                setPlaceholder("")
            }
        }
    }
    const handleNext = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!data.gmail || !data.password) {
            toast.error("Please fill the details")
            navigator.vibrate(200)
            return
        }
        try {
            const res = await fetch("/api/userDataPut", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    gmail: data.gmail,
                    password: data.password,
                }),
                credentials: "include"
            })
            const dataBackend = await res.json()
            if (res.ok) {
                toast.success("Account verified")
                router.push("/newacc/1/createProfile")
            }else{
                toast.error(dataBackend.message)
            }
        } catch (error) {
            alert(`Happening error,${error}`)
        }
    }
    return (
        <>
            <div className="flex justify-center items-center md:h-screen">
                <form action="" onSubmit={handleNext} className="flex flex-col w-[350px] gap-2 md:w-[580px]">
                    <h1 className="font-bold text-2xl">Enter your gmail or mobile number.</h1>
                    <input type="email" placeholder="Enter your gmail or mobile number" value={data.gmail} className="border-2 border-gray rounded px-2 py-2" onChange={handleChange} name="gmail" />
                    <h1 className="font-bold text-2xl">Create a password</h1>
                    <p>Create a password atleast six letters or numbers.It should be something that other's cannot guess.</p>
                    <input type="password" placeholder="Enter new password" className="border-2 border-gray rounded px-2 py-2" value={data.password} onChange={handleChange} name="password" />
                    {placeholder &&
                        (<p className="text-red-500">{placeholder}</p>)}
                    <button className="bg-blue-500 text-white rounded-2xl px-3 py-3" type="submit">Next</button>
                </form>
            </div>
        </>
    )
}
export default Page

"use client"

import Link from "next/link";

const Header = () => {
    return (
        <>
           <Link href="/Form"><div className=" sticky top-0 bg-blue-700 flex items-center text-white justify-center h-24 text-2xl font-bold md:h-8 text-2xl font-bold">VibeChat</div></Link>
        </>
    )
}
export default Header;
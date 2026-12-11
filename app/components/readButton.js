"use client"

import Link from "next/link"
import { LuBookOpenText } from "react-icons/lu"
import { useAppSelector } from "../redux/hooks"


export default function ReadButton({ id, subReq }){
  const user = useAppSelector((state) => state.user)

  return(
    <Link href={!subReq ? `/app/bookPlayer/${id}` : user.subscriptionStatus === "premium-plus" ? `/app/bookPlayer/${id}` : "/sales" }  >
      <button 
        className="read__book" 
      >
        <LuBookOpenText /> Read
      </button>
    </Link>
  )
}
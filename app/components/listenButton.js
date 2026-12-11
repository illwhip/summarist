"use client"

import Link from "next/link"
import { SlMicrophone } from "react-icons/sl"
import { useAppSelector } from "../redux/hooks"

export default function ListenButton({ id, subReq }){
   const user = useAppSelector((state) => state.user)

  return(
    <Link href={!subReq ? `/app/bookPlayer/${id}` : user.subscriptionStatus === "premium-plus" ? `/app/bookPlayer/${id}` : "/sales" } >
      <button 
        className="read__book" 
      >
        <SlMicrophone /> Listen
      </button>
    </Link>
  )
}
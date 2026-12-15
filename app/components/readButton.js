"use client"

import Link from "next/link"
import { LuBookOpenText } from "react-icons/lu"
import { useEffect, useState } from "react"
import { getAuth } from "firebase/auth"
import { app } from "@/app/firebase/init"
import { checkSubStatus } from "../firebase/checkSubStatus"
import { useAppSelector } from "@/app/redux/hooks"
import CreateModal from "./createModal"
import { openModal } from "../redux/features/openLoginSlice"
import { useAppDispatch } from '../redux/hooks'


export default function ReadButton({ id, subReq, text }){
  const user = useAppSelector((state) => state.user)
  const dispatch = useAppDispatch()
  const [isPremium, setIsPremium] = useState(false)
  const auth = getAuth(app)
    
    useEffect(() => {
      const checkPremium = async () => {
        const newPremiumStatus = auth.currentUser
          ? await checkSubStatus(app)
          : false
        setIsPremium(newPremiumStatus)
      }
      checkPremium()
    }, [app, auth.currentUser?.uid])

  return(
    <Link href={!user ? dispatch(() => openModal()) : !subReq ? `/app/bookPlayer/${id}` : isPremium ? `/app/bookPlayer/${id}` : "/sales" }  >
      <button 
        className="read__book" 
      >
        <LuBookOpenText /> {text}
      </button>
      <CreateModal />
    </Link>
  )
}
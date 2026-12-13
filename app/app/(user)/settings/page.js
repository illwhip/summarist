"use client"

import LoggedOutSettings from "@/app/components/loggedoutSetting"
import { checkSubStatus } from "@/app/firebase/checkSubStatus"
import { app } from "@/app/firebase/init"
import { useAppSelector } from "@/app/redux/hooks"
import { getAuth } from "firebase/auth"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Settings() {
  const user = useAppSelector((state) => state.user)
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

  return (
    <div className="settings--container">
      <h2 className="settings--heading">Settings</h2>
      <div className="user--info">
        {user ? 
          <>
            <div className="user--info--sub">
              <h3 className="user--heading">Your Subscription plan</h3>
              <p className="user--para">{isPremium ? "Premium-plus" : "Basic"}</p>
              {isPremium ? null : 
              <Link href="/sales" >
                <button className="btn upgrade--btn" type="button" >
                  Upgrade to Premium
                </button>
              </Link>}
            </div>
            <div className="user--info--sub">
              <h3 className="user--heading">Email</h3>
              <p className="user--para">{user.email}</p>
            </div>
          </>        
        :
        <LoggedOutSettings page="see your settings"/> 
        }
      </div>
    </div>    
  )
}
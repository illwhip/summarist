"use client"

import LoggedOutSettings from "@/app/components/loggedoutSetting"
import { useAppSelector } from "@/app/redux/hooks"
import Link from "next/link"


export default function Settings() {
  const user = useAppSelector((state) => state.user)

  return (
    <div className="settings--container">
      <h2 className="settings--heading">Settings</h2>
      <div className="user--info">
        {user ? 
          <>
            <div className="user--info--sub">
              <h3 className="user--heading">Your Subscription plan</h3>
              <p className="user--para">{user.subscriptionStatus}</p>
              {/* {user.subscriptionStatus === "Basic" ? */}
              <Link href="/sales" >
                <button className="btn upgrade--btn" type="button" >
                  Upgrade to Premium
                </button>
              </Link>
              {/* :
              null} */}
            </div>
            <div className="user--info--sub">
              <h3 className="user--heading">Email</h3>
              <p className="user--para">{user.email}</p>
            </div>
          </>        
        :
        <LoggedOutSettings page="settings"/> 
        }
      </div>
    </div>    
  )
}
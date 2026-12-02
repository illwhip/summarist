"use client"

import { PiHouseLineLight } from "react-icons/pi"
import { RiBallPenLine } from "react-icons/ri"
import { IoMdSearch, IoMdHelpCircleOutline } from "react-icons/io"
import { BsBookmark } from "react-icons/bs"
import { CiSettings } from "react-icons/ci"
import { LuLogOut } from "react-icons/lu"
import { logOut } from '../firebase/helpers'
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { openModal } from "../redux/features/openLoginSlice"
import { RiFontSize } from "react-icons/ri"
import Link from "next/link"
import Image from "next/image"
import logo from "/public/logo.png"
import classNames from "classnames"
import { useState } from "react"
import { usePathname } from "next/navigation"


export default function SideBar() {
  const dispatch = useAppDispatch()
  const bookOpen = useAppSelector((state) => state.textSize.bookOpen)
  const user = useAppSelector((state) => state.user)
  const [activeForYou, setActiveForYou] = useState(true)
  const [activeMyLibrary, setActiveMyLibrary] = useState(false)
  const [activeSettings, setActiveSettings] = useState(false)

  function activeTab() {
    const pathname = usePathname()
    if(pathname === "/app/forYou") { 
      setActiveForYou(true)
      setActiveMyLibrary(false)
      setActiveSettings(false)
    }
    if(pathname === "/app/myLibrary") {
      setActiveForYou(false)
      setActiveMyLibrary(true)
      setActiveSettings(false)
    }
    if(pathname === "/app/settings") {
      setActiveForYou(false)
      setActiveMyLibrary(false)
      setActiveSettings(true)
    }
   
  }
  
  return (
    <div className="sidebar--open">
      <div className="sidebar">
        <figure className="logo--img--wrapper">
          <Image className="logo--img" src={logo} alt="Summarist Icon" />
        </figure>
        <div className="sidebar--wrapper">
          <div className="sidebar--top">
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": activeForYou})}></div>
              <Link className="sidebar--link" href="/app/forYou" onClick={() => activeTab()}>
                <div className="sidebar--link--icon--wrapper">
                  <PiHouseLineLight />
                </div>
                <span className="sidebar--link--text">
                  For you
                </span>
              </Link>
            </div>
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": activeMyLibrary})}></div>
              <Link className="sidebar--link" href="/app/myLibrary" onClick={() => activeTab()}>
                <div className="sidebar--link--icon--wrapper">
                <BsBookmark />
                </div>
                <span className="sidebar--link--text">
                  My Library
                </span>              
              </Link>
            </div>
            <div className="link--line">
              <div className="active--tab"></div>
              <div className="sidebar--link inactive">
                <div className="sidebar--link--icon--wrapper">
                  <RiBallPenLine />
                </div>
                <span className="sidebar--link--text">
                  Highlights
                </span>
              </div>
            </div>
            <div className="link--line">
              <div className="active--tab"></div>
              <div className="sidebar--link inactive">
                <div className="sidebar--link--icon--wrapper">
                  <IoMdSearch />
                </div>
                <span className="sidebar--link--text"> 
                  Search
                </span>
              </div>
            </div>
            {bookOpen ? 
              <div className="link--line">
                <button className="text-size size-1">
                  <RiFontSize />
                </button>
                <button className="text-size size-2">
                  <RiFontSize />
                </button>
                <button className="text-size size-3">
                  <RiFontSize />
                </button>
                <button className="text-size size-4">
                  <RiFontSize />
                </button>
              </div>
            :
              null
            }       
          </div>      
          <div className="sidebar__bottom">
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": activeSettings})}></div>
              <Link className="sidebar--link" href="/app/settings" onClick={() => activeTab()}>
                <div className="sidebar--link--icon--wrapper">
                  <CiSettings />
                </div> 
                <span className="sidebar--link--text">
                  Settings
                </span>
              </Link>
            </div>
            <div className="link--line">
              <div className="active--tab"></div>
              <div className="sidebar--link inactive" >
                <div className="sidebar--link--icon--wrapper">
                  <IoMdHelpCircleOutline />
                </div>
                <span className="sidebar--link--text">
                  Help & Support
                </span>
              </div>
            </div>
            <div className="link--line active">
              <div className="active--tab"></div>
              <button
                type="button"
                className="sidebar--log--btn"
                onClick={
                  !user ? 
                  () => dispatch(openModal())
                  : 
                  () => logOut(dispatch)
                }
              >
                <div className="sidebar--link--icon--wrapper">
                  <LuLogOut />
                </div>
                <span className="sidebar--link--text">
                  {!user ? "Login" : "Logout"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
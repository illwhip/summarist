"use client"

import { PiHouseLineLight } from "react-icons/pi"
import { RiBallPenLine, RiFontSize } from "react-icons/ri"
import { IoMdSearch, IoMdHelpCircleOutline } from "react-icons/io"
import { BsBookmark } from "react-icons/bs"
import { CiSettings } from "react-icons/ci"
import { LuLogOut } from "react-icons/lu"
import { logOut } from '../firebase/helpers'
import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { openModal } from "../redux/features/openLoginSlice"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import logo from "/public/logo.png"
import classNames from "classnames"
import { sizeOne, sizeTwo, sizeThree, sizeFour } from "../redux/features/textSizeSlice"
import { closeMenu } from "../redux/features/burgerMenuSlice"


export default function SideBar() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user)
  const activeSize = useAppSelector((state) => state.textSize.activeSize)
  const isOpen = useAppSelector((state) => state.burgerMenu.isOpen)
  const pathname = usePathname()
  const isBookPlayer = pathname.startsWith("/app/bookPlayer/")

  return (
    <>
    <div className={classNames("sidebar--backdrop", {"sidebar--backdrop--open": isOpen})} onClick={() => dispatch(closeMenu())}></div>
      <div className={classNames("sidebar", {"sidebar--open": isOpen})}>      
        <figure className="logo--img--wrapper">
          <Image className="logo--img" src={logo} alt="Summarist Icon" />
        </figure>
        <div className={classNames("sidebar--wrapper", {"sidebar--bookplayer": isBookPlayer})}>
          <div className="sidebar--top">
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": pathname === "/app/forYou"})}></div>
              <Link className="sidebar--link" href="/app/forYou" onClick={() => dispatch(closeMenu())}>
                <div className="sidebar--link--icon--wrapper">
                  <PiHouseLineLight />
                </div>
                <span className="sidebar--link--text">
                  For you
                </span>
              </Link>
            </div>
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": pathname === "/app/myLibrary"})}></div>
              <Link className="sidebar--link" href="/app/myLibrary" onClick={() => dispatch(closeMenu())}>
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
            {isBookPlayer ? 
              <div className="link--line">
                <div className="text--size--wrapper">
                  <button 
                    className={classNames("text-size size-1", {"active--size" : activeSize === "size-1"})} 
                    type="button" 
                    onClick={() => dispatch(sizeOne())}
                  >
                    <RiFontSize />
                  </button>
                  <button 
                    className={classNames("text-size size-2", {"active--size" : activeSize === "size-2"})} 
                    type="button" 
                    onClick={() => dispatch(sizeTwo())}
                  >
                    <RiFontSize />
                  </button>
                  <button 
                    className={classNames("text-size size-3", {"active--size" : activeSize === "size-3"})} 
                    type="button" 
                    onClick={() => dispatch(sizeThree())}
                  >
                    <RiFontSize />
                  </button>
                  <button 
                    className={classNames("text-size size-4", {"active--size" : activeSize === "size-4"})} 
                    type="button" 
                    onClick={() => dispatch(sizeFour())}
                  >
                    <RiFontSize />
                  </button>
                </div>
              </div>
            :
              null
            }       
          </div>      
          <div className="sidebar__bottom">
            <div className="link--line active">
              <div className={classNames("active--tab", {"active--tab--on": pathname === "/app/settings"})}></div>
              <Link className="sidebar--link" href="/app/settings" onClick={() => dispatch(closeMenu())}>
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
    </>
  )
}
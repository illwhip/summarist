"use client"

import { useState } from "react"
import { getSearchBooks } from "../redux/functions"
import { IoSearch } from "react-icons/io5"
import Image from "next/image"
import logo from "/public/logo.png"
import { useAppDispatch } from "../redux/hooks"
import { openMenu } from "../redux/features/burgerMenuSlice"


export default function SearchBar() {
  const [bookSearch, setBookSearch] = useState("")
  const dispatch = useAppDispatch()
  
  return (
    <>
      <div className="search--bar">
        <div className="search--bar--container">
          <figure className="logo--img--wrapper">
            <Image className="logo--img search--bar--logo" src={logo} alt="Summarist Icon" />
          </figure>
          <div className="search--bar--wrapper">
            <form className="search--form" onSubmit={getSearchBooks}>
              <input
                id="userInput"
                type="text"
                value={bookSearch}
                onChange={(e) => {setBookSearch(e.target.value)}}
                placeholder="Search for books"
              />
              <button 
                className="search--btn" 
                type="submit">
                  <IoSearch />
              </button>          
            </form> 
            <div 
              className="burger--menu"
              onClick={() => dispatch(openMenu())}
            >
              ☰
            </div>          
          </div>
        </div>
      </div>
    </>
  )
}
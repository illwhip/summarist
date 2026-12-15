"use client"

import { useEffect, useState } from "react"
import { IoSearch } from "react-icons/io5"
import Image from "next/image"
import logo from "/public/logo.png"
import { useAppDispatch } from "../redux/hooks"
import { openMenu } from "../redux/features/burgerMenuSlice"
import SearchItem from "./searchItem"
import { createLibrary } from "../redux/functions"


export default function SearchBar() {
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState(false)
  const [bookSearch, setBookSearch] = useState("")
  const [results, setResults] = useState([])
 

  async function getSearchBooks() {
    setLoading(true)    
    const library = await createLibrary()
    setResults(library.filter(book => book.title.toLowerCase().includes(bookSearch.toLowerCase()) || book.author.toLowerCase().includes(bookSearch.toLowerCase())))
    setLoading(false) 
    return results
  }

  useEffect(() => {
    if(bookSearch === "") return undefined
    getSearchBooks(bookSearch)
  }, [bookSearch])
 
  return (
    <>
      <div className="search--bar">
        <div className="search--bar--container">
          <figure className="logo--img--wrapper">
            <Image className="logo--img search--bar--logo" src={logo} alt="Summarist Icon" />
          </figure>
          <div className="search--bar--wrapper">
            <form 
              className="search--form" 
              onSubmit={(e) => {
                if (pending) {
                  e.preventDefault();
                  return;
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                e.preventDefault();
              }
            }}>
              <input
                id="userInput"
                type="text"
                value={bookSearch}
                onChange={(e) => setBookSearch(e.target.value)}
                placeholder="Search for books"
              />
              <button 
                className="search--btn" 
                type="submit">
                  <IoSearch />
              </button>          
            </form>
            {bookSearch === "" ?
            null
            :
            <div className="search--results">
              {results.length === 0 ?
              <div className="search--item--empty">
                <p>No books meet the search, try something else</p>
              </div>
              :
              results.map((book) => <SearchItem loading={loading} book={book} key={book.id}/>)}              
            </div>
            }  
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
"use client"

import { useState } from "react"
import { BsBookmark } from "react-icons/bs"
import { BsBookmarkFill } from "react-icons/bs"

export default function FavoriteBtn() {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    !isFavorite ? 
    <button 
      type="button"
      className="add--library"
      onClick={() => setIsFavorite(true)}
    > 
        <BsBookmark /> Add title to My Library
    </button>
    :
    <button 
      type="button"
      className="add--library"
      onClick={() => setIsFavorite(false)} 
    > 
        <BsBookmarkFill /> Add title to My Library
    </button>    
  )          
}
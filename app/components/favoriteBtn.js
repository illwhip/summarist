"use client"

import { BsBookmark } from "react-icons/bs"
import { BsBookmarkFill } from "react-icons/bs"


export default function FavoriteBtn({ book }) {

  return (
    !book.favorite || false ? 
    <button 
      type="button"
      className="add--library"
      onClick={() => addFavorite()}
    > 
        <BsBookmark /> Add title to My Library
    </button>
    :
    <button 
      type="button"
      className="add--library"
      onClick={() => removeFavorite()} 
    > 
        <BsBookmarkFill /> Add title to My Library
    </button>    
  )          
}
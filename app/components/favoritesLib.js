"use client"

import { useAppSelector } from "../redux/hooks"
import BookCard from "./bookCard"


export default function FavoritesLib({ favorites }) {
  const user = useAppSelector((state) => state.user)

  return (
    user ?
    <div className="saved--books--container">
      <div className="saved--books">
        <h1 className="saved--books--heading">Saved Books</h1>
        <span className="saved--books--subheader">{favorites.length} {favorites.length === 0 ? "item" : "items"}</span>
      </div>
      <div className="saved--collection">
        {favorites.length === 0 ? 
        <div className="empty--collection">
          <h2 className="empty--title">Save your favorite books!</h2>
          <p className="empty--para">When you save a book, it will appear here.</p>
        </div>
        :
        favorites.map((book) => <BookCard book={book} key={book.id}/>)
        }        
      </div>
    </div>
    :
    null
  )
}
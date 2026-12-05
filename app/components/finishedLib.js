"use client"

import BookCard from "./bookCard"


export default function FinishedLib({ finished }) {

  return (
    <div className="finished--books--container">
      <div className="finished--books">
        <h2 className="finished--books--heading">Finished</h2>
        <span className="finished--books--subheader">{finished.length} {finished.length === 1 ? "item" : "items"}</span>
      </div>
      <div className="finished--collection">
        {finished.length === 0 ?
          <div className="empty--collection">
            <h2 className="empty--title">Done and dusted!</h2>
            <p className="empty--para">When you finish a book, you can find it here later.</p>
          </div>
        :
          finished.map((book) => <BookCard book={book} key={book.id} />)
        }        
      </div>
    </div>
  )
}

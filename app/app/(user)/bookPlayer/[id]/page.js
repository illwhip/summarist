

import Player from "@/app/components/player"
import { findBook } from "@/app/redux/functions"

export default async function BookPlayer({ params }) {
  const { id } = await params
  const book = await findBook(id)

  return (
    <>
      <div className="player--container">
        <div className="player--title">
          <h2 className="book--title">{book.title}</h2>
        </div>
        <div className="player--summary">
          <p className="player--summary--para">{book.summary}</p>
        </div>
      </div>
      <Player book={book}/>
    </>
  )
}
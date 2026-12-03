

import BookPlayerContent from "@/app/components/bookPlayerContent"
import Player from "@/app/components/player"
import { findBook } from "@/app/redux/functions"

export default async function BookPlayer({ params }) {
  const { id } = await params
  const book = await findBook(id)

  return (
    <>
      <BookPlayerContent book={book}/>
      <Player book={book}/>
    </>
  )
}
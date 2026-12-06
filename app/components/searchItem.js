import { useRef } from "react"
import Skeleton from "./skeleton"
import { LuClock3 } from "react-icons/lu"
import { formatTime } from "./player"
import Link from "next/link";


export default function SearchItem({ loading, book }) {
  const audioRef = useRef(null)

  return (
    <div className="search--item">
      {loading ?
      <Skeleton width="100%" height="50px" borderRadius="4px" />
      :     
      <div className="search--item--container">
        <Link href={`/app/book/${id}`}>
          <figure className="search--item--img--wrapper">
            <img src={book.imageLink} alt="" />
          </figure>
          <div className="search--item--info">
            <h5 className="search--item--title">{book.title}</h5>
            <p className="search--item--author">{book.author}</p>
            <span classnName="search--item--duration"><LuClock3 />  {formatTime(`${audioRef.book.audioLink.duration}`)}</span>
          </div>
        </Link>
      </div>}
    </div>
  )
}
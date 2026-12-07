import Link from "next/link";
import { LuClock3 } from "react-icons/lu"
import { FaRegStar } from "react-icons/fa"
import Skeleton from "./skeleton";
import { AudioDuration } from "./audioDuration";

export default function BookCard({ book }){

  return (
    !!book ?
    <div className="book--card">
      <Link href={`/app/book/${book.id}`} className="book--link">
        <div className="book-card--wrapper">
          <div>
            <img className="book--card--img" src={book.imageLink} alt="" />
            {book.subscriptionRequired ? 
            <div className="book--card--subscription">
              <p>Premium</p>
            </div>
            :
            null
            }
          </div>
          <h4 className="book--card--title">{book.title}</h4>
          <p className="book--card--author">{book.author}</p>
          <p className="book--card--subtitle">{book.subTitle}</p>
          <div className="book--card--stats">
            <span className="card--clock"><LuClock3 /> <AudioDuration audioLink={book.audioLink} format={"digital"} /></span>
            <span className="card--star"><FaRegStar /> {book.averageRating}</span>
          </div>
        </div>
      </Link>
    </div>
    :
    <div className="book--card">
      <Link href={`/app/book/${book.id}`} className="book--link">
        <div className="book-card--wrapper">
          <div>
           <Skeleton width="100%" height="150px" borderRadius="4px" />
          </div>
          <h4 className="book--card--title"><Skeleton width="50px" height="16px" /></h4>
          <p className="book--card--author"><Skeleton width="50px" height="16px" /></p>
          <p className="book--card--subtitle"><Skeleton width="50px" height="16px" /></p>
          <div className="book--card--stats">
            <span className="card--clock"><LuClock3 /><Skeleton width="10px" height="10px" borderRadius="4px" /></span>
            <span className="card--star"><FaRegStar /><Skeleton width="10px" height="10px" borderRadius="4px" /></span>
          </div>
        </div>
      </Link>
    </div>
  )
}
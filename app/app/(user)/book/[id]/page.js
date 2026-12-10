
import { FaRegStar } from "react-icons/fa6"
import { SlMicrophone } from "react-icons/sl"
import { LuClock } from "react-icons/lu"
import { HiOutlineLightBulb } from "react-icons/hi"
import { findBook } from "@/app/redux/functions"
import ReadButton from "@/app/components/readButton"
import ListenButton from "@/app/components/listenButton"
import FavoriteBtn from "@/app/components/favoriteBtn"
import { getFavoriteBooks } from "@/app/redux/books"

export const dynamic = "force-dynamic"

export default async function Book({ params }) {
  const { id } = await params
  const [book, favorites] = await Promise.all([
    findBook(id),
    getFavoriteBooks(),
  ])
  var tags = book.tags
  const initialFavorite = favorites.some((favorite) => favorite.id === book.id)

  return (
    <div className="book--page">
      <div className="book--container">
        <div className="book--info">
          <h2 className="book--title">{book.title}</h2>
          <h3 className="book--author">{book.author}</h3>
          <p className="book--subtitle">{book.subTitle}</p>
          <div className="book--stats">
            <div className="book--rating">
              <FaRegStar />
              <span>{book.averageRating} ({book.totalRating})</span>
            </div>
            <div className="book--time">
              <LuClock />
              <span>{book.tags.time}</span>
            </div>
            <div className="book--media">
              <SlMicrophone />
              <span>{book.type}</span>
            </div>            
            <div className="book--ideas">
              <HiOutlineLightBulb />
              <span>{book.keyIdeas} Key ideas</span>
            </div>
          </div>
          <div className="book--options">
            <ReadButton id={book.id} subReq={book.subscriptionRequired}/>
            <ListenButton id={book.id} subReq={book.subscriptionRequired}/>                      
          </div>
          <FavoriteBtn book={book} initialFavorite={initialFavorite}/>
        </div>
        <div className="book__cover--wrapper">
          <img src={book.imageLink} alt="Book cover" />
        </div>
      </div>
      <div className="book--summary">
        <h2>What's it about?</h2>
        <div className="book--tags">
          {tags.map((tag, index) => (
            <div key={index} className="book--tag">
              {tag}
            </div>
          ))}
        </div>
        <p className="added--description">{book.bookDescription}</p>
        <h2>About the author</h2>
        <p className="added--description">{book.authorDescription}</p>
      </div>
    </div>
  )
}


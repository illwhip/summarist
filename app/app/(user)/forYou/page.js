
import { AudioDuration } from "@/app/components/audioDuration"
import BookCard from "@/app/components/bookCard"
import { getRecommendedBooks, getSelectedBook, getSuggestedBooks } from "@/app/redux/functions"
import Link from "next/link"
import { FaPlayCircle } from "react-icons/fa"



export default async function ForYou() {
  const [ selected, recommended, suggested ] = await Promise.all([
    getSelectedBook(),
    getRecommendedBooks(),
    getSuggestedBooks()
  ])


  function parseTime() {
    const time = "03:28"

    const parts = time.split(":");
    if (parts.length !== 2) return null; 
    const minutes = Number(parts[0]) + "mins";
    const seconds = Number(parts[1]) + "secs";
    if (isNaN(minutes) || isNaN(seconds)) return null; 
    return {minutes, seconds};
  }

  return(
    <div className="for__you--container">
      <h2 className="for__you--heading">Selected just for you</h2>
      <div className="selected">        
        {selected.map((book) => 
          <Link href={`/app/book/${book.id}`} key={book.id} className="selected--book">
            <p className="selected--book__subtitle">{book.subTitle}</p>
            <div className="selected--book__divider"></div>
            <div className="selected--row">
              <img src={book.imageLink} alt="Book cover" className="selected--book--img"/>
              <div className="selected--book__stats">
                <h5 className="selected--book--title">{book.title}</h5>
                <p className="selected--book--author">{book.author}</p>
                <div className="selected--book--time--container">
                  <div className="selected--book--play">
                    <FaPlayCircle />
                  </div>
                  <p className="selected--book--time"><AudioDuration audioLink={book.audioLink} format={"block"} /></p>
                </div>
              </div>
            </div>
          </Link>
        )}        
      </div>

      <div className="recommended--books">
        <h2 className="for__you--heading">Recommended For You</h2>
        <p className="for__you--subheader">We think you'll like these</p>
        <div className="recommended--row">
          {recommended.map((book) => <BookCard book={book} key={book.id}/>)}
        </div>
      </div>

      <div className="suggested--books">
        <h2 className="for__you--heading">Suggested Books</h2>
        <p className="for__you--subheader">Browse those books</p>        
      </div>
      <div className="suggested--row">
        {suggested.map((book) => <BookCard book={book} key={book.id}/>)}
      </div>
    </div>
  )
}
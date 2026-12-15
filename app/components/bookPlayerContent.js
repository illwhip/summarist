"use client"

import { useAppSelector } from "../redux/hooks"
import LoggedOutSettings from "./loggedoutSetting"

export default function BookPlayerContent({ book }) {
  const activeSize = useAppSelector((state) => state.textSize.activeSize)
  const user = useAppSelector((state) => state.user)


  return (
      <div className="player--container">
        <div className="player--title">
          <h2 className="book--title">{book.title}</h2>
        </div>
        {!book.subscriptionRequired ?  
        <div className="player--summary">
          <p className={`player--summary--para ${activeSize}`}>{book.summary}</p>
        </div>
        :
        user ?
        <div className="player--summary">
          <p className={`player--summary--para ${activeSize}`}>{book.summary}</p>
        </div>
        :
        <div className="player--logged--out--container">
          <LoggedOutSettings page="read and listen to the book"/>
        </div>}
      </div>
    )
  }
" use client"

import { useAppSelector } from "../redux/hooks"

export default function BookPlayerContent({ book }) {
  const activeSize = useAppSelector((state) => state.textSize.activeSize)

  return (
      <div className="player--container">
        <div className="player--title">
          <h2 className="book--title">{book.title}</h2>
        </div>
        <div className="player--summary">
          <p className={`player--summary--para ${activeSize}`}>{book.summary}</p>
        </div>
      </div>
    )
  }
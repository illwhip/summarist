"use client"

import { useRef, useState } from "react"
import { RiForward10Fill } from "react-icons/ri"
import { RiReplay10Line } from "react-icons/ri"
import { IoPlayCircleSharp, IoPauseCircleSharp } from "react-icons/io5"

function formatTime(seconds) {
  const min = Math.floor(seconds / 60)
  const sec = Math.floor(seconds % 60)
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
}

export default function Player({ book }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  if(!book) return null

  function togglePlay() {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  function rewind() {
    audioRef.current.currentTime -= 10
  }

  function fastForward() {
    audioRef.current.currentTime += 10
  }

  async function handleMarkFinished() {
    const response = await fetch(`/api/library/${book.id}`, {
      method: "PATCH",
    });

    if (!response.ok) {
      console.error("Could not mark finished");
      return;
    }
  }
  
  if(currentTime === duration) {
    const id = book.id
    handleMarkFinished(id)
  }

  return (
    <div className="player--box">
      <audio
        ref={audioRef}
        src={book.audioLink}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
        onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="player--content">
        <div className="book--playing">
          <figure className="book--cover--wrapper">
            <img src={book.imageLink} alt="Book Cover" className="book--cover--player"/>
          </figure>
          <div className="title__author">
            <p className="player--title">{book.title}</p>
            <p className="player--author">{book.author}</p>
          </div>
        </div>

        <div className="controls">
          <button type="button" className="rewind--btn" onClick={rewind}><RiReplay10Line /></button>
          <button type="button" className="play--btn" onClick={togglePlay}>
            {isPlaying ? <IoPauseCircleSharp /> : <IoPlayCircleSharp />}
          </button>
          <button type="button" className="fastforward--btn" onClick={fastForward}><RiForward10Fill /></button>
        </div>

        <div className="tracking--bar">
          <p className="audio-time">{formatTime(currentTime)}</p>
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={(e) => (audioRef.current.currentTime = e.target.value)}
          />
          <p className="audio-time">{formatTime(duration)}</p>
        </div>
      </div>
    </div>
  )
}
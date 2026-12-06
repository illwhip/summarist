"use client"

import { useState, useEffect, useRef } from "react";
import { formatTime } from "./player";

export function AudioDuration({ audioLink, format }) {
  const [duration, setDuration] = useState(null)
  const audioRef = useRef(audioLink || null)

  useEffect(() => {
    if(!audioLink) return

    const audio = new Audio(audioLink)
    audioRef.current = audio

    audio.onloadeddata = () => {
      setDuration(audio.duration)
    }
    audio.onloadedmetadata = () => {
      setDuration(audio.duration)
    }
    return () => {
      audio.pause()
      audio.load()
    }
  }, [audioLink])

  if(format === "digital"){
    const time = formatTime(duration)
    return time
  }
  if(format === "block") {
    const digitalTime = formatTime(duration)
    const parts = digitalTime.split(":")
    const min = parseInt(parts[0], 10)
    const sec = parseInt(parts[1], 10)
    if(isNaN(min) || isNaN(sec) || min < 0 || sec > 59) {
      return "Invalid Time"
    }
    const time = `${min} mins ${sec} secs`
    return time
  }
  return 
}
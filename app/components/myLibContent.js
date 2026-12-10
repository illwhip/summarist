"use client"

import { useAppSelector } from "../redux/hooks"
import FavoritesLib from "./favoritesLib"
import FinishedLib from "./finishedLib"
import LoggedOutSettings from "./loggedoutSetting"


export default function MyLibContent({ favorites, finished }) {
  const user = useAppSelector((state) => state.user)

  return (
    user ?
    <div className="mylibrary--container">
      <FavoritesLib favorites={favorites} />
      <FinishedLib finished={finished} />
    </div>
    :
    <LoggedOutSettings page="see your library"/>
  )
} 

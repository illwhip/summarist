
import FavoritesLib from "@/app/components/favoritesLib"
import FinishedLib from "@/app/components/finishedLib"
import LoggedOutSettings from "@/app/components/loggedoutSetting"
import { getFavoriteBooks, getFinishedBooks } from "@/app/redux/functions"



export default async function MyLibrary() {
  const favorites = await getFavoriteBooks()
  const finished = await getFinishedBooks()
  

  return (
    <div className="mylibrary--container">
      <FavoritesLib favorites={favorites} />
      <FinishedLib finished={finished} />
      {favorites === null && finished === null ?
      <LoggedOutSettings page="Library"/>
      :
      null}
    </div>
  )
}

import MyLibContent from "@/app/components/myLibContent"
import { getFavoriteBooks, getFinishedBooks } from "@/app/redux/functions"

export default async function MyLibrary() {
  const[ favorites, finished ]= await Promise.all([
    getFavoriteBooks(),
    getFinishedBooks()
  ])

  return (
    <MyLibContent favorites={favorites} finished={finished} />
  )
}

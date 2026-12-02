

import { getFavoriteBooks, getFinishedBooks } from "@/app/redux/functions"



export default async function MyLibrary() {
  const[ favorites, finished ]= await Promise.all([
    getFavoriteBooks(),
    getFinishedBooks()
  ])

  return (
    <MyLibraryContent favorites={favorites} finished={finished} />
  )
}

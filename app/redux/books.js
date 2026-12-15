import "server-only"
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { findBook } from "./functions"

const libraryFile = path.join(process.cwd(), "app", "data", "library.json")

export async function getFavoriteBooks() {
  const data = JSON.parse(await readFile(libraryFile, "utf8"))
  return data.filter((book) => book.favorite === true)  
}

export async function getFinishedBooks() {
  const data = JSON.parse(await readFile(libraryFile, "utf8"))
  return data.filter((book) => book.finished === true)  
}

export async function saveBook(favLib) {
  await writeFile(libraryFile, JSON.stringify(favLib, null, 2))
}

export async function updateLibrary(book) {
  const userLibrary = JSON.parse(await readFile(libraryFile, "utf8"))
  const index = userLibrary.findIndex((item) => item.id === book.id)
  
  if(index >= 0) {
    userLibrary[index] = {
      ...userLibrary[index],
      ...book
    }
  }
  else {
    userLibrary.push(book)
  }
  await saveBook(userLibrary)
  return book
}

export async function addFavorite(id) {
  const foundBook = await findBook(id)

  if(!foundBook) return null

  const favoriteBook = {
    ...foundBook,
    favorite: true,
  }
  return updateLibrary(favoriteBook)
}

export async function removeFavorite(id) {
  const foundBook = await findBook(id)

  if(!foundBook) return null

  const favoriteBook = {
    ...foundBook,
    favorite: false,
  }
  return updateLibrary(favoriteBook)
}

export async function markFinished(id) {
  const foundBook = await findBook(id)

  if(!foundBook) return null

  const finishedBook = {
    ...foundBook,
    finished: true,
  }
  return updateLibrary(finishedBook)
}




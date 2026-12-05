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
  const userLibrary = await readFile(libraryFile, "utf8")
  await saveBook([...userLibrary, book]) 
  return 
}

export async function addFavorite(id) {
  const favBook = findBook(id)
  const favMark = { favorite: true }
  const book = [...favBook, favMark]
  await updateLibrary(book)
}

export async function removeFavorite(id) {
  const userLibrary = await getFavoriteBooks()
  const remaining = userLibrary.filter((book) => book.id !== id)
  if(remaining.length === userLibrary.length) return false

  await saveBook(remaining)
  return true
}

export async function markFinished(id) {
  const finBook = findBook(id)
  const finMark = { finished: true }
  const book = [...finBook, finMark]   
  await updateLibrary(book)
}




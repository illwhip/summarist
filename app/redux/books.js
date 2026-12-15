import "server-only"
import { findBook } from "./functions"
import { getFirestore, collection, doc, getDoc, setDoc, addDoc } from "firebase/firestore"
import { app } from "../firebase/init";


export async function LibraryFile() {
  const db = getFirestore(app)
  const library = await getDoc(doc(db, "books", "1"))
  return library
} 

export async function saveBook() {
  const db = getFirestore(app);
  await setDoc(doc(db, "books", "1"), { book });
}


export async function getFavoriteBooks() {
  const data = JSON.parse(await LibraryFile())
  return data.filter((book) => book.favorite === true || uid === user.uid)  
}

export async function getFinishedBooks() {
  const data = JSON.parse(await LibraryFile())
  return data.filter((book) => book.finished === true || uid === user.uid)  
}


export async function updateLibrary(book) {
  const userLibrary = JSON.parse(await LibraryFile())
  const index = userLibrary.findIndex((item) => item.id === book.id || uid === user.uid)
  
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
    uid: user.uid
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
    uid: user.uid
  }
  return updateLibrary(finishedBook)
}




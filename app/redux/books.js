import { findBook } from "./functions"
import { collection, doc, getDoc, setDoc } from "firebase/firestore"
import { auth, db } from "../firebase/init";


export async function LibraryFile() {
  const user = auth.currentUser;
  if (!user) return [];

  const snapshot = await getDoc(
    collection(db, "users", user.uid, "library")
  );

  return snapshot.docs.map(doc => doc.data());
}

export async function saveBook(book) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  await setDoc(
    doc(db, "users", user.uid, "library", book.id),
    book,
    { merge: true }
  );
}

export async function getFavoriteBooks() {
  const data = await LibraryFile();
  return data.filter(book => book.favorite === true);
}

export async function getFinishedBooks() {
  const data = await LibraryFile();
  return data.filter(book => book.finished === true);
}

export async function updateLibrary(book) {
  await saveBook(book);
  return book;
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




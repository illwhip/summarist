
import axios from 'axios';


export async function getSelectedBook() {
  const { data } = await axios.get("https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected")
  return data
}

export async function getRecommendedBooks() {
  const { data } = await axios.get("https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended")
  return data
}

export async function getSuggestedBooks() {
  const { data } = await axios.get("https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested")
  return data
}

export async function getSearchBooks() {
  
  return 
}

export async function createLibrary(){
  const [ selected, recommended, suggested ] = await Promise.all([
    getSelectedBook(),
    getRecommendedBooks(),
    getSuggestedBooks()
  ])
  const library = [...selected, ...recommended, ...suggested]
  return library
}

export async function findBook(id) {
  const library = await createLibrary()
  return library.find((book) => book.id === id)
}


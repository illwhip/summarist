"use client"

import { useState, useEffect } from "react"
import { BsBookmark, BsBookmarkFill } from "react-icons/bs"
import { useAppSelector } from "../redux/hooks"
import { addFavorite, removeFavorite, getFavoriteBooks } from "../redux/books"
import { useDispatch } from "react-redux"
import { openModal } from "../redux/features/openLoginSlice"

export default function FavoriteBtn({ book }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const user = useAppSelector(state => state.user);
  const dispatch = useDispatch()

  useEffect(() => {
    setIsFavorite(false);
    if (!user) return;

    async function checkFavorite() {
      const favorites = await getFavoriteBooks();
      setIsFavorite(favorites.some(item => item.id === book.id));
    }

    checkFavorite().catch(console.error);
  }, [user, book.id]);

  async function handleAddFavorite() {
    if (!user) {
      dispatch(openModal());
      return;
    }
    await addFavorite(book.id);
    setIsFavorite(true);
  }

  async function handleRemoveFavorite() {
    if (!user) {
      dispatch(openModal());
      return;
    }
    await removeFavorite(book.id);
    setIsFavorite(false);
  }

  return (
    <button
      type="button"
      className="add--library"
      onClick={isFavorite ? handleRemoveFavorite : handleAddFavorite}
    >
      {isFavorite ? <BsBookmarkFill /> : <BsBookmark />}
      {isFavorite ? " Added to My Library" : " Add title to My Library"}
    </button>
  );
}
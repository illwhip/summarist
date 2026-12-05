"use client"

import { useState } from "react"
import { BsBookmark, BsBookmarkFill } from "react-icons/bs"


export default function FavoriteBtn({ book, initialFavorite }) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite)

  async function handleAddFavorite() {
    const response = await fetch(`/api/library/${book.id}`, {
      method: "PATCH",
    });

    if (!response.ok) {
      console.error("Could not add favorite");
      return;
    }

    setIsFavorite(true);
  }

  async function handleRemoveFavorite() {
    const response = await fetch(`/api/library/${book.id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      console.error("Could not remove favorite");
      return;
    }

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
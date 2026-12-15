"use client";

import { useState, useEffect } from "react";
import MyLibContent from "@/app/components/myLibContent";
import { getFavoriteBooks, getFinishedBooks } from "@/app/redux/books";
import { useAppSelector } from "@/app/redux/hooks";

export default function MyLibrary() {
  const user = useAppSelector(state => state.user);
  const [favorites, setFavorites] = useState([]);
  const [finished, setFinished] = useState([]);

  useEffect(() => {
    setFavorites([]);
    setFinished([]);

    if (!user) return;

    getFavoriteBooks().then(setFavorites).catch(console.error);
    getFinishedBooks().then(setFinished).catch(console.error);
  }, [user]);

  return (
    <MyLibContent favorites={favorites} finished={finished} />
  );
}
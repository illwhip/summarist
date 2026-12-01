"use client"

import { useEffect } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase/init"
import { useAppDispatch } from "../redux/hooks"
import { setUser, clearUser } from "../redux/features/logSlice"

export default function AuthListener() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser({ uid: user.uid, email: user.email }))
      } else {
        dispatch(clearUser())
      }
    })
    return unsubscribe
  }, [dispatch])

  return null
}
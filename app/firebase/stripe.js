"use client"

import { getAuth } from "firebase/auth"
import { addDoc, collection, getFirestore, onSnapshot } from "firebase/firestore"
import { app } from "./init"

export const getCheckoutUrl = async () => {
  const auth = getAuth(app)
  const userId = auth.currentUser?.uid
  if(!user) throw new Error("User is not authenticated")
  
  const db = getFirestore(app)
  const checkoutSessionRef = collection(db, userId)
  const docRef = await addDoc(checkoutSessionRef, {
    price: priceId,
    success_url: window.location.origin,
    cancel_url: window.location.origin
  })

  return new Promise((resolve, reject) => {
    const unsubscribe = onSnapshot(docRef, (snap) => {
      const { error, url } = snap.data() 
      if(error) {
        unsubscribe()
        reject(new Error(`An error occurred: ${error.message}`))
      }
      if(url) {
        unsubscribe()
        resolve(url)
      }
    })
  })

}
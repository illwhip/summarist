"use client"

import { getAuth } from "firebase/auth"
import { addDoc, collection, getFirestore, onSnapshot } from "firebase/firestore"


export const getCheckoutUrl = async (app, priceId) => {
  const auth = getAuth(app)
  const userId = auth.currentUser?.uid
  if(!userId) throw new Error("User is not authenticated")
  
  const db = getFirestore(app)
  const checkoutSessionRef = collection(
    db,
    "customers",
    userId,
    "checkout_sessions"
  )
  if(priceId === "price_1UlcejKdG1o0AQu8uhfY86gK") {
  const docRef = await addDoc(checkoutSessionRef, {
    price: priceId,
    trial_period_days: 7,
    success_url: `${window.location.origin}/app/myLibrary`,
    cancel_url: `${window.location.origin}/app/forYou`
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
  else {
  const docRef = await addDoc(checkoutSessionRef, {
    price: priceId,
    success_url: `${window.location.origin}/app/myLibrary`,
    cancel_url: `${window.location.origin}/app/forYou`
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
}
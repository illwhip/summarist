import { getAuth } from "firebase/auth"
import { collection, getFirestore, onSnapshot, query, where } from "firebase/firestore"
import { app } from "./init"


export const checkSubStatus = async () => {
  const auth = getAuth(app)
  const userId = auth.currentUser?.uid
  if(!userId) throw new Error("user not logged in")
  
  const db = getFirestore(app)
  const subscriptionsRef = collection(
    db,
    "customers",
    userId,
    "subscriptions"
  )
  const q = query(subscriptionsRef, where("status", "in", ["trialing", "active"])
  )

  return new Promise((resolve, reject) => {
    const unsubscribe = onSnapshot(
      q, 
      (snapshot) => {
        if(snapshot.docs.length === 0) {
          resolve(false)
        }
        else {
          resolve(true)
        }
        unsubscribe()
      },
    reject
    )
  })
}
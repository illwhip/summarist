import { getAuth } from "firebase/auth"
import { collection, getFirestore, onSnapshot, query, where } from "firebase/firestore"
import { app } from "./init"
import { useAppSelector } from "../redux/hooks"


export const checkSubStatus = async () => {
  const user = useAppSelector((state) => state.user)
  const auth = getAuth(app)
  const userId = auth.currentUser?.uid
  if(!user) throw new Error("user not logged in")
  
  const db = getFirestore(app)
  const subscriptionsRef = collection(db, userId)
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
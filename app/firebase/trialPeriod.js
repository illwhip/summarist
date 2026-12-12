"use client"

import { collection, doc, addDoc } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';

const db = getFirestore();

const docRef = await addDoc(
  collection(
    db,
    "customers",
    currentUser.uid,
    "checkout_sessions"
  ),
  {
    price: "prod_VnD43Gy1sDt8Ft",
    trial_period_days: 7,
    success_url: window.location.origin,
    cancel_url: window.location.origin,
  }
);
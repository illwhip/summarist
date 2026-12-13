"use client"

import { collection, addDoc } from 'firebase/firestore';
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
    price: "price_1UlcejKdG1o0AQu8uhfY86gK",
    trial_period_days: 7,
    success_url: window.location.origin,
    cancel_url: window.location.origin,
  }
);
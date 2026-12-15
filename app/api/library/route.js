import { updateLibrary } from "@/app/redux/books"
import { createLibrary } from "@/app/redux/functions"
import { NextResponse } from "next/server";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/firebase";

export async function POST(request) {
  const data = await request.json();
  const book = updateLibrary(data)
  await setDoc(doc(db, { book }));
  return NextResponse.json({ success: true });
}

export async function GET() {
  const library = await createLibrary()
  return Response.json(library)
}


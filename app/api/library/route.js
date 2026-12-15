import { updateLibrary } from "@/app/redux/books"
import { createLibrary } from "@/app/redux/functions"

export async function GET() {
  const library = await createLibrary()
  return Response.json(library)
}

export async function POST(request) {
  const data = await request.json()

  const book = await updateLibrary(data)
  return Response.json(book, { status: 201 })
}


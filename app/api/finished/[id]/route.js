import { markFinished } from "@/app/redux/books";


export async function PATCH(request, { params }) {
  const { id } = await params;
  const book = await markFinished(id);

  if (!book) {
    return Response.json({ error: "Book not found" }, { status: 404 });
  }

  return Response.json(book);
}

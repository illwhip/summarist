import { addFavorite, removeFavorite } from "@/app/redux/books";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const book = await addFavorite(id);

  if (!book) {
    return Response.json({ error: "Book not found" }, { status: 404 });
  }

  return Response.json(book);
}

export async function DELETE(request, { params }) {
  const { id } = await params;
    const deleted = await removeFavorite(id);
    if(!deleted) {
      return Response.json({ error: "Book not found." }, { status: 404 });
    }
    return Response.json({ success: true })
}
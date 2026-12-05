import { removeFavorite, updateLibrary } from "@/app/redux/books";


export async function PATCH(request, { params }) {
  const { id } = await params;
  const data = await request.json()

  const userLibrary = await updateLibrary()
  
  return Response.json(userLibrary)
}

export async function DELETE(request, { params }) {
  const { id } = await params;
    const deleted = await removeFavorite(id);
    if(!deleted) {
      return Response.json({ error: "Book not found." }, { status: 404 });
    }
    return Response.json({ success: true })
}
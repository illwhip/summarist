



export async function PATCH(request, { params }) {
  const { id } = await params;
  const data = await request.json()

  const userLibrary = await updateLibrary(id, data)
  if(!userLibrary) {
    return Response.json({ error: "Books not found"}, { status: 404 })
  }

  return Response.json(book)
}

export async function DELETE(request, { params }) {
  const { id } = await params;
    const deleted = await removeBook(id);
    if(!deleted) {
      return Response.json({ error: "Book not found." }, { status: 404 });
    }
    return Response.json({ success: true })
}
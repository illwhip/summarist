import { updateLibrary } from "@/app/redux/functions"


export async function GET() {
  const library = await getExpenses()
  return Response.json(expenses)
}

export async function POST(request) {
  const data = await request.json()

  const library = await updateLibrary(data)
  return Response.json(expense, { status: 201 })
}


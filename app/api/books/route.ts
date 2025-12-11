import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    
    const userHeader = request.headers.get("user");
    if (!userHeader) {
      return NextResponse.json(
        { error: "Usuário não encontrado no token" },
        { status: 401 }
      );
    }

    const user = JSON.parse(userHeader);

    const books = await prisma.book.findMany({
      where: { userId: user.id },
    });

    return NextResponse.json(books);
  } catch (error) {
    console.error("Erro ao buscar livros:", error);

    return NextResponse.json(
      { error: "Erro ao buscar livros" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { title, author } = await request.json();

    if (!title || !author) {
      return NextResponse.json(
        { error: "Título e autor são obrigatórios" },
        { status: 400 }
      );
    }

    
    const userHeader = request.headers.get("user");
    if (!userHeader) {
      return NextResponse.json(
        { error: "Usuário não encontrado no token" },
        { status: 401 }
      );
    }

    const user = JSON.parse(userHeader); 

    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        userId: user.id, 
      },
    });

    return NextResponse.json(newBook, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar livro:", error);

    return NextResponse.json(
      { error: "Erro ao criar livro" },
      { status: 500 }
    );
  }
}

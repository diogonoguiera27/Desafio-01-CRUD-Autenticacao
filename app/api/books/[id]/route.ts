import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const userHeader = req.headers.get("user");
    if (!userHeader) {
      return NextResponse.json(
        { error: "Usuário não autenticado" },
        { status: 401 }
      );
    }

    const user = JSON.parse(userHeader);

    const book = await prisma.book.findFirst({
      where: {
        id,
        userId: user.id,
      },
    });

    if (!book) {
      return NextResponse.json(
        { error: "Livro não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(book);
  } catch (error) {
    console.error("Erro ao buscar livro:", error);
    return NextResponse.json(
      { error: "Erro interno ao buscar livro" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { title, author } = await req.json();

    const userHeader = req.headers.get("user");
    if (!userHeader) {
      return NextResponse.json(
        { error: "Usuário não autenticado" },
        { status: 401 }
      );
    }

    const user = JSON.parse(userHeader);

    const updated = await prisma.book.updateMany({
      where: {
        id,
        userId: user.id,
      },
      data: { title, author },
    });

    if (updated.count === 0) {
      return NextResponse.json(
        { error: "Livro não encontrado ou não pertence ao usuário" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Livro atualizado com sucesso" });
  } catch (error) {
    console.error("Erro ao atualizar livro:", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar livro" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const userHeader = req.headers.get("user");
    if (!userHeader) {
      return NextResponse.json(
        { error: "Usuário não autenticado" },
        { status: 401 }
      );
    }

    const user = JSON.parse(userHeader);

    const deleted = await prisma.book.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    });

    if (deleted.count === 0) {
      return NextResponse.json(
        { error: "Livro não encontrado ou não pertence ao usuário" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Livro deletado com sucesso" });
  } catch (error) {
    console.error("Erro ao excluir livro:", error);
    return NextResponse.json(
      { error: "Erro interno ao excluir livro" },
      { status: 500 }
    );
  }
}

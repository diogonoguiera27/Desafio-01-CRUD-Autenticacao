"use client";

import Link from "next/link";

type Book = {
  id: string;
  title: string;
  author: string;
};

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void; // 🔥 recebe função para deletar
}

export default function BookCard({ book, onDelete }: BookCardProps) {
  return (
    <div className="bg-gray-800 p-4 rounded shadow flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold">{book.title}</h2>
        <p className="text-gray-400">{book.author}</p>
      </div>

      <div className="flex gap-4">
        <Link
          href={`/books/${book.id}`}
          className="text-blue-400 underline hover:text-blue-300"
        >
          Editar
        </Link>

        <button
          onClick={() => onDelete(book.id)}
          className="text-red-400 underline hover:text-red-300"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

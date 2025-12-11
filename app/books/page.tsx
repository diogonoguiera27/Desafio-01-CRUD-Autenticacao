"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BookCard from "../components/BookCard";

type Book = {
  id: string;
  title: string;
  author: string;
};

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

 
  const loadBooks = useCallback(async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      console.log("%c[TOKEN NO CLIENTE]", "color: yellow; font-weight: bold;", token);

      if (!token) {
        setError("Nenhum token encontrado. Faça login novamente.");
        router.push("/auth/login");
        return;
      }

      console.log(
        "%c[SENDING REQUEST HEADERS]",
        "color: cyan; font-weight: bold;",
        { Authorization: `Bearer ${token}` }
      );

      const res = await fetch("/api/books", {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("%c[RESPONSE STATUS]", "color: orange; font-weight: bold;", res.status);

      if (res.status === 401) {
        console.log("%c[401 ERROR - TOKEN REJEITADO]", "color: red; font-weight: bold;");
        setError("Sessão expirada. Faça login novamente.");
        router.push("/auth/login");
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        console.log("%c[RESPONSE ERROR BODY]", "color: red; font-weight: bold;", data);
        throw new Error(data.error || "Erro ao carregar livros");
      }

      const data: Book[] = await res.json();
      console.log("%c[BOOKS LOADED]", "color: lightgreen; font-weight: bold;", data);

      setBooks(data);

    } catch (err: unknown) {
      console.log("%c[CLIENT ERROR]", "color: red; font-weight: bold;", err);

      setError(err instanceof Error ? err.message : "Erro inesperado ao carregar livros.");
    } finally {
      setLoading(false);
      console.log("%c[LOADBOOKS FINALIZADO]", "color: blue; font-weight: bold;");
    }
  }, [router]);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Usuário não autenticado.");
      router.push("/auth/login");
      return;
    }

    if (!confirm("Tem certeza que deseja excluir este livro?")) return;

    try {
      const res = await fetch(`/api/books/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Erro ao excluir livro.");
        return;
      }

      alert("Livro excluído com sucesso!");

      
      setBooks((prev) => prev.filter((b) => b.id !== id));

    } catch (error) {
      alert("Erro inesperado ao excluir.");
    }
  };

  return (
    <div className="p-8">

      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Meus Livros</h1>

        <Link
          href="/books/new"
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
        >
          Novo Livro
        </Link>
      </div>

      {loading && <p>Carregando livros...</p>}
      {error && <p className="text-red-400">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {books.map((b) => (
          <BookCard key={b.id} book={b} onDelete={handleDelete} />
        ))}
      </div>

      {!loading && books.length === 0 && (
        <p className="text-gray-400 mt-6">Nenhum livro cadastrado ainda.</p>
      )}
    </div>
  );
}

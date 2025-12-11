"use client";

import { useState, useEffect, useCallback } from "react";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";
import { useParams, useRouter } from "next/navigation";

type Book = {
  id: string;
  title: string;
  author: string;
};

export default function EditBookPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadBook = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Usuário não autenticado.");
        router.push("/auth/login");
        return;
      }

      console.log("[LOAD BOOK] Buscando livro:", id);

      const res = await fetch(`/api/books/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        console.error("[LOAD BOOK ERROR]", data);
        setError(data.error || "Erro ao carregar livro.");
        return;
      }

      const data: Book = await res.json();

      console.log("[BOOK LOADED]", data);

      setTitle(data.title);
      setAuthor(data.author);
    } catch (err) {
      console.error("[LOAD BOOK EXCEPTION]", err);
      setError("Erro inesperado ao carregar livro.");
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  
  useEffect(() => {
    loadBook();
  }, [loadBook]);

  const handleSave = async () => {
    setError("");

    if (!title || !author) {
      setError("Preencha todos os campos.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Usuário não autenticado.");
      router.push("/auth/login");
      return;
    }

    try {
      console.log("[UPDATE BOOK] Enviando atualização:", { title, author });

      const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, author }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("[UPDATE ERROR]", data);
        setError(data.error || "Erro ao atualizar livro.");
        return;
      }

      alert("Livro atualizado com sucesso!");
      router.push("/books");

    } catch (err) {
      console.error("[UPDATE EXCEPTION]", err);
      setError("Erro inesperado ao atualizar livro.");
    }
  };

  
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-6 font-bold">Editar Livro</h1>

      {loading && <p>Carregando livro...</p>}

      {error && (
        <p className="text-red-400 mt-2 mb-4">{error}</p>
      )}

      {!loading && !error && (
        <div className="w-96 flex flex-col gap-4">
          <Input
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <Input
            label="Autor"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <Button onClick={handleSave}>Salvar Alterações</Button>
        </div>
      )}
    </div>
  );
}

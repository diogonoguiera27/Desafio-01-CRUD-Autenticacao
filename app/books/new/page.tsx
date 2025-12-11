"use client";

import { useState } from "react";
import Input from "@/app/components/Input";
import Button from "@/app/components/Button";
import { useRouter } from "next/navigation";

export default function NewBookPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");

  const handleCreate = async () => {
    setError("");

    if (!title || !author) {
      setError("Preencha todos os campos.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Nenhum token encontrado. Faça login novamente.");
      router.push("/auth/login");
      return;
    }

    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, author }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao criar livro.");
        return;
      }

      alert("Livro criado com sucesso!");
      router.push("/books");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro inesperado ao criar livro.");
      }
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-6 font-bold">Novo Livro</h1>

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

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <Button onClick={handleCreate}>Salvar</Button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setError("");

    if (!name || !email || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao realizar cadastro.");
        return;
      }

      alert("Conta criada com sucesso!");
      router.push("/auth/login");
    } catch (err) {
      console.error("Erro ao registrar:", err);
      setError("Erro inesperado. Tente novamente.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-8 w-96 rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-white">Criar Conta</h1>

        <div className="flex flex-col gap-4">
          <Input
            label="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <Button onClick={handleRegister}>Cadastrar</Button>

          <p className="text-center text-gray-400 mt-3">
            Já possui conta?
            <Link href="/auth/login" className="text-blue-400 underline ml-1">
              Fazer Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

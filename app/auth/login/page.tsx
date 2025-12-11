"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import Input from "@/app/components/Input";
import Button from "@/app/components/Button";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Credenciais inválidas.");
        return;
      }

      
      localStorage.setItem("token", data.token);

      
      router.push("/books");
    } catch (error) {
      console.error("Erro no login:", error);
      setError("Erro inesperado. Tente novamente.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-8 w-96 rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-white">Login</h1>

        <div className="flex flex-col gap-4">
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

          <Button onClick={handleLogin}>Entrar</Button>

          <p className="text-center text-gray-400 mt-3">
            Não possui conta?
            <Link href="/auth/register" className="text-blue-400 underline ml-1">
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

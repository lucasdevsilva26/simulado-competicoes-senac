"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightToBracket } from "@fortawesome/free-solid-svg-icons";
import H1 from "./H1";
import { useState } from "react";
import { redirect } from "next/navigation";

export default function LoginForm() {
  const [email, emailSet] = useState("");
  const [senha, senhaSet] = useState("");

  return (
    <form
      className="flex flex-col w-full max-w-100 p-4 gap-8 h-max border-3 border-(--mainColor) rounded-xl"
      onSubmit={async (e) => {
        e.preventDefault();

        const response = await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user: {
              email: email,
              senha: senha,
            },
          }),
        });
        const data = await response.json();

        if (!response.ok) {
          alert(data.msg);
        } else {
          redirect("/landing");
        }
      }}
    >
      <div className="flex flex-col items-center justify-center gap-5">
        <FontAwesomeIcon
          icon={faRightToBracket}
          className="w-10! h-10! text-(--mainColor)"
        />
        <H1>Entrada</H1>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-col">
          <label htmlFor="email">
            E-mail{" "}
            <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={email}
            onChange={(e) => emailSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="senha">
            Senha <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="senha"
            type="password"
            placeholder="Digite sua senha"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={senha}
            onChange={(e) => senhaSet(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center justify-center flex-col gap-1">
        <button
          type="submit"
          className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        >
          Entrar
        </button>

        <button
          className="text-(--linkColor)"
          onClick={() => {
            redirect("/signon");
          }}
        >
          Não tem uma conta? Clique aqui
        </button>
      </div>
    </form>
  );
}

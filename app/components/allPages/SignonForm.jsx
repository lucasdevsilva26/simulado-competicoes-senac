"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faUser,
  faUserNurse,
} from "@fortawesome/free-solid-svg-icons";
import H1 from "./H1";
import { useState } from "react";
import { redirect } from "next/navigation";
import P from "./P";

export default function SignonForm() {
  const [tipo, tipoSet] = useState(1);
  const [nome, nomeSet] = useState("");
  const [email, emailSet] = useState("");
  const [senha, senhaSet] = useState("");
  const [confirmSenha, confirmSenhaSet] = useState("");
  const [cpf, cpfSet] = useState("");
  const [telefone, telefoneSet] = useState("");
  const [endereco, enderecoSet] = useState("");

  return (
    <form
      className="flex flex-col w-full max-w-100 p-4 gap-8 h-max border-3 mt-4 border-(--mainColor) rounded-xl"
      onSubmit={async (e) => {
        e.preventDefault();

        const response = await fetch("/api/signon", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user: {
              tipo: tipo,
              nome: nome,
              email: email,
              senha: senha,
              cpf: cpf,
              telefone: telefone,
              endereco: endereco,
            },
          }),
        });
        const data = await response.json();

        if (senha !== confirmSenha) {
          alert("As senhas precisam ser iguais!");
        } else if (!response.ok) {
          alert(data.msg);
        } else {
          redirect("/landing");
        }
      }}
    >
      <div className="flex flex-col items-center justify-center gap-5">
        <FontAwesomeIcon
          icon={faPenToSquare}
          className="w-10! h-10! text-(--mainColor)"
        />
        <H1>Cadastro</H1>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-col w-full">
          <label htmlFor="nome">
            Nome <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={nome}
            onChange={(e) => nomeSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full">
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

        <div className="flex flex-col w-full">
          <label htmlFor="senha">
            Senha <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="senha"
            type="password"
            placeholder="Digite sua senha"
            minLength={8}
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={senha}
            onChange={(e) => senhaSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full">
          <label htmlFor="confirmarSenha">
            Confirmar Senha{" "}
            <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="confirmarSenha"
            type="password"
            minLength={8}
            placeholder="Digite sua senha novamente"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={confirmSenha}
            onChange={(e) => confirmSenhaSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full">
          <label htmlFor="cpf">
            CPF <span className="text-(--errorColor) font-extrabold!">*</span>
          </label>
          <input
            id="cpf"
            type="text"
            placeholder="Digite seu CPF"
            minLength={11}
            maxLength={11}
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={cpf.replace(/\D/g, "")}
            onChange={(e) => cpfSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full">
          <label htmlFor="telefone">
            Telefone
            <span className="text-(--errorColor) font-extrabold!">*</span>{" "}
          </label>
          <input
            id="telefone"
            type="text"
            placeholder="Digite seu número de telefone"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={telefone.replace(/\D/g, "")}
            onChange={(e) => telefoneSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-full">
          <label htmlFor="endereco">
            Endereço
            <span className="text-(--errorColor) font-extrabold!">*</span>{" "}
          </label>
          <input
            id="endereco"
            type="text"
            placeholder="Digite seu e-mail"
            className="p-2 border-2 border-(--mainColor) rounded-xl"
            required
            value={endereco}
            onChange={(e) => enderecoSet(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div
            className={
              "w-full h-10 border-3 border-(--mainColor) rounded-full relative duration-1000 cursor-pointer " +
              (tipo === 2 ? "border-(--correctColor)!" : "")
            }
            onClick={() => tipoSet(tipo === 1 ? 2 : 1)}
          >
            <div
              className={
                "w-7 h-7 rounded-full border-6 border-(--mainColor) bg-(--bgColor1) absolute left-1/100 top-1/2 -translate-y-1/2 z-2 duration-1000 " +
                (tipo === 2
                  ? "left-99/100! -translate-x-1/1 border-(--correctColor)!"
                  : "")
              }
            />

            <div
              className={
                "w-85/100 h-2 rounded-full bg-(--mainColor) absolute left-1/2 top-1/2 -translate-1/2 z-1 duration-1000 " +
                (tipo === 2 ? "bg-(--correctColor)!" : "")
              }
            />
          </div>

          <div className="flex flex-wrap items-center justify-between">
            <P
              className={"flex items-center justify-center text-(--mainColor)"}
            >
              <FontAwesomeIcon
                icon={faUser}
                className="w-10! h-10! text-(--mainColor)"
              />
              Paciente
            </P>

            <P className={"text-(--txtColor4)"}>ou</P>

            <P
              className={
                "flex items-center justify-center text-(--correctColor)"
              }
            >
              Profissional
              <FontAwesomeIcon
                icon={faUserNurse}
                className="w-10! h-10! text-(--correctColor)"
              />
            </P>
          </div>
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
            redirect("/login");
          }}
        >
          Não tem uma conta? Clique aqui
        </button>
      </div>
    </form>
  );
}

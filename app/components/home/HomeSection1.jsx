"use client";

import Image from "next/image";
import P from "../../components/allPages/P";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { redirect } from "next/navigation";

export default function HomeSection1() {
  return (
    <section className="flex flex-col items-center gap-10 w-full">
      <div className="w-full relative">
        <Image
          src={"/bgImage.jpg"}
          alt="Casal de idosos juntos e abraçados."
          width={1000}
          height={1000}
          loading="eager"
          className="w-full! h-100! object-cover"
        />

        <Image
          src={"/logo-branca.png"}
          alt="Logo da plataforma Vida+Fácil"
          width={1000}
          height={1000}
          loading="eager"
          className="w-70! h-70! object-cover absolute top-1/2 right-1/9 -translate-y-1/2"
        />
      </div>

      <P className={"text-center px-20"}>
        O Vida+Fácil é uma plataforma digital desenvolvida para tornar o acesso
        à saúde mais humanizado, simples e seguro para pessoas idosas e seus
        cuidadores.
      </P>

      <div className="flex items-center justify-center gap-5 h-10 w-full">
        <button
          className="flex items-center justify-center gap-2 w-max px-4 py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
          onClick={() => {
            redirect("/login");
          }}
        >
          <FontAwesomeIcon
            icon={faRightToBracket}
            className="w-5! h-5! text-(--bgColor1)"
          />
          Entrar
        </button>

        <button
          className="flex items-center justify-center gap-2 w-max px-4 py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
          onClick={() => {
            redirect("/signon");
          }}
        >
          <FontAwesomeIcon
            icon={faPenToSquare}
            className="w-5! h-5! text-(--bgColor1)"
          />
          Cadastrar-se
        </button>
      </div>
    </section>
  );
}

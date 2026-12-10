"use client";

import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { redirect } from "next/navigation";
import { useState } from "react";
import SideMenuGuest from "./SideMenuGuest";
import SideMenuAuth from "./SideMenuAuth";

export default function Header({ auth, sessao }) {
  const [sideMenuState, sideMenuStateSet] = useState(false);

  return (
    <header className="flex items-center justify-between px-10 w-full max-w-3xl h-20 bg-(--mainColor) border-b-3 border-(--bgColor1) fixed top-0 left-1/2 -translate-x-1/2 z-1">
      <button
        onClick={() => {
          sideMenuStateSet(false);
          redirect(auth ? "/landing" : "/");
        }}
      >
        <Image
          src={"/logo-branca.png"}
          alt="Logo da plataforma Vida+Fácil"
          width={100}
          height={100}
          loading="eager"
          className="w-25! h-25! object-cover"
        />
      </button>

      <button
        className="p-2 bg-(--mainColor) rounded-md"
        onClick={() => sideMenuStateSet(!sideMenuState)}
      >
        <FontAwesomeIcon
          icon={faBars}
          className="w-10! h-10! text-(--bgColor1)"
        />
      </button>

      {auth && sessao ? (
        <SideMenuAuth state={sideMenuState} stateSet={sideMenuStateSet} />
      ) : (
        <SideMenuGuest state={sideMenuState} stateSet={sideMenuStateSet} />
      )}
    </header>
  );
}

import {
  faHouse,
  faPenToSquare,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { faXmarkSquare } from "@fortawesome/free-solid-svg-icons/faXmarkSquare";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { redirect } from "next/navigation";

export default function SideMenuGuest({ state, stateSet }) {
  return (
    <aside
      className={
        "flex flex-col gap-5 w-100 px-10 py-20 h-screen bg-(--bgColor1) border-l-4 border-(--mainColor) fixed top-0 right-0 duration-1000 z-100 " +
        (state ? "" : "translate-x-full opacity-0")
      }
    >
      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => {
          stateSet(!state);
          redirect("/");
        }}
      >
        <FontAwesomeIcon
          icon={faHouse}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Início
      </button>

      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => {
          stateSet(!state);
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
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => {
          stateSet(!state);
          redirect("/signon");
        }}
      >
        <FontAwesomeIcon
          icon={faPenToSquare}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Cadastrar-se
      </button>

      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => stateSet(false)}
      >
        <FontAwesomeIcon
          icon={faXmarkSquare}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Fechar
      </button>
    </aside>
  );
}

import {
  faBook,
  faHouse,
  faNotesMedical,
  faPenToSquare,
  faRightToBracket,
  faStethoscope,
  faUserXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faXmarkSquare } from "@fortawesome/free-solid-svg-icons/faXmarkSquare";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { redirect } from "next/navigation";

export default function SideMenuAuth({ state, stateSet }) {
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
          redirect("/landing");
        }}
      >
        <FontAwesomeIcon
          icon={faNotesMedical}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Marcadores
      </button>

      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => {
          stateSet(!state);
          redirect("/agendamentos");
        }}
      >
        <FontAwesomeIcon
          icon={faStethoscope}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Agendamentos
      </button>

      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={() => {
          stateSet(!state);
          redirect("/contents");
        }}
      >
        <FontAwesomeIcon
          icon={faBook}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Conteúdos
      </button>

      <button
        className="flex items-center justify-center gap-2 w-full py-1 bg-(--mainColor) text-(--txtColor1)! rounded-md"
        onClick={async () => {
          stateSet(!state);

          const response = await fetch("/api/logout");
          const data = await response.json();

          if (!response.ok) {
            alert(data.msg);
          } else {
            redirect("/");
          }
        }}
      >
        <FontAwesomeIcon
          icon={faUserXmark}
          className="w-5! h-5! text-(--bgColor1)"
        />
        Sair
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

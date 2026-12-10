"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import H1 from "../allPages/H1";
import {
  faBars,
  faCalendar,
  faNotesMedical,
  faPencil,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import H2 from "../allPages/H2";

export default function LandingSection1() {
  const ref = useRef(null);

  const hoje = new Date();
  const dia = hoje.getDate();
  const mes = hoje.getMonth() + 1;
  const ano = hoje.getFullYear();

  const [date, dateSet] = useState(
    `${ano}-${mes < 10 ? "0" + mes : mes}-${dia < 10 ? "0" + dia : dia}`,
  );
  const [newValue, newValueSet] = useState(0);
  const [marcadorSelected, marcadorSelectedSet] = useState(1);
  const [glicemia, glicemiaSet] = useState(null);
  const [sistolica, sistolicaSet] = useState(null);
  const [diastolica, diastolicaSet] = useState(null);
  const [peso, pesoSet] = useState(null);

  useEffect(() => {
    async function getMarcadores() {
      const response = await fetch("/api/marcadores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: date,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.msg);
      } else {
        glicemiaSet(data.datas.glicemia);
        sistolicaSet(data.datas.pressao_sistolica);
        diastolicaSet(data.datas.pressao_diastolica);
        pesoSet(data.datas.peso);
      }
    }
    getMarcadores();
  }, [date]);

  return (
    <section className="flex flex-col items-center w-full px-4 py-10 gap-5">
      <div className="flex flex-col items-center justify-center gap-5 text-(--mainColor)">
        <FontAwesomeIcon
          icon={faNotesMedical}
          className="w-10! h-10! text-(--mainColor)"
        />
        <H1>Marcadores de Saúde</H1>
      </div>

      <div className="flex items-center justify-center w-full py-4 border-y-3 border-(--bgColor3)">
        <div className="w-max text-(--mainColor) border-3 p-2 rounded-xl">
          <button
            className={"flex items-center justify-center gap-2"}
            onClick={() => {
              ref.current?.showPicker();
            }}
          >
            Escolher data{" "}
            <FontAwesomeIcon
              icon={faCalendar}
              className="w-5! h-5! text-(--mainColor)"
            />
          </button>

          <input
            type="date"
            ref={ref}
            value={date}
            onChange={(e) => dateSet(e.target.value)}
            className="border-b-2 cursor-pointer outline-none"
          />
        </div>
      </div>

      <form
        className="flex items-center justify-center w-full pb-4 border-b-3 border-(--bgColor3)"
        onSubmit={(e) => {
          e.preventDefault();

          async function setMarcadores() {
            const response = await fetch("/api/marcadores", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                date: date,
                valor: newValue,
                marcador: marcadorSelected,
              }),
            });
            const data = await response.json();

            if (!response.ok) {
              alert(data.msg);
            } else {
              glicemiaSet(data.datas.glicemia);
              sistolicaSet(data.datas.pressao_sistolica);
              diastolicaSet(data.datas.pressao_diastolica);
              pesoSet(data.datas.peso);
            }
          }
          setMarcadores();
        }}
      >
        <div className="flex flex-col gap-4 w-full text-(--mainColor) border-3 p-2 rounded-xl">
          <div className="flex gap-2">
            <label htmlFor="marcador">
              {" "}
              <H2 className={"text-(--txtColor6)"}>Definir</H2>
            </label>

            <H2
              className={"text-3xl! border-3 border-(--mainColor) rounded-md"}
            >
              <select
                id="marcador"
                value={marcadorSelected}
                onChange={(e) => marcadorSelectedSet(e.target.value)}
                className="w-full text-ellipsis overflow-hidden"
              >
                <option value="1">Glicemia</option>
                <option value="2">Pressão Sistólica</option>
                <option value="3">Pressão Diastólica</option>
                <option value="4">Peso</option>
              </select>
            </H2>
          </div>

          <div>
            <input
              id="email"
              type="number"
              placeholder="Digite o valor do marcador"
              className="w-full p-2 border-2 border-(--mainColor) rounded-xl text-(--txtColor6)"
              required
              value={String(newValue).replace(/\D/g, "")}
              onChange={(e) => newValueSet(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={
              "flex items-center justify-center gap-2 w-full py-2 rounded-md font-extrabold duration-1000 " +
              (![glicemia, sistolica, diastolica, peso][marcadorSelected - 1]
                ? "bg-(--correctColor) text-(--txtColor6)"
                : "bg-(--mainColor) text-(--txtColor1)")
            }
          >
            <FontAwesomeIcon
              icon={
                ![glicemia, sistolica, diastolica, peso][marcadorSelected - 1]
                  ? faPlus
                  : faPencil
              }
              className={
                "w-5! h-5!" +
                (![glicemia, sistolica, diastolica, peso][marcadorSelected - 1]
                  ? "text-(--txtColor6)!"
                  : "text-(--bgColor1)")
              }
            />
            {![glicemia, sistolica, diastolica, peso][marcadorSelected - 1]
              ? "Adicionar"
              : "Editar"}
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-10 w-full">
        <article className="flex flex-col items-center justify-centerw-full p-2 gap-2 rounded-xl border-4 border-(--mainColor) text-center">
          <H2 className={"text-(--txtColor9)!"}>Glicemia</H2>

          <div className="flex gap-2">
            <H2>{glicemia ? glicemia : "?"}</H2> <H2>mg/dL</H2>
          </div>
        </article>

        <article className="flex flex-col items-center justify-centerw-full p-2 gap-2 rounded-xl border-4 border-(--mainColor) text-center">
          <H2 className={"text-(--txtColor9)!"}>Pressão Sistólica</H2>

          <div className="flex gap-2">
            <H2>{sistolica ? sistolica : "?"}</H2> <H2>mmHg</H2>
          </div>
        </article>

        <article className="flex flex-col items-center justify-centerw-full p-2 gap-2 rounded-xl border-4 border-(--mainColor) text-center">
          <H2 className={"text-(--txtColor9)!"}>Pressão Diastólica</H2>

          <div className="flex gap-2">
            <H2>{diastolica ? diastolica : "?"}</H2> <H2>mmHg</H2>
          </div>
        </article>

        <article className="flex flex-col items-center justify-centerw-full p-2 gap-2 rounded-xl border-4 border-(--mainColor) text-center">
          <H2 className={"text-(--txtColor9)!"}>Peso</H2>

          <div className="flex gap-2">
            <H2>{peso ? peso : "?"}</H2> <H2>Kg</H2>
          </div>
        </article>
      </div>
    </section>
  );
}

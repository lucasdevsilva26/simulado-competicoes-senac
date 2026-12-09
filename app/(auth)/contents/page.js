import PageMain from "../../components/allPages/PageMain";
import PageDiv from "../../components/allPages/PageDiv";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import H1 from "../../components/allPages/H1";
import { faBook } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import P from "../../components/allPages/P";
import H2 from "../../components/allPages/H2";

export default function Home() {
  const cards = [
    {
      img: "/contentThumb1.png",
      title: "A Importância da Atividade Física na Terceira Idade",
      description:
        "Praticar atividade física regularmente é essencial em todas as fases da vida, mas se torna ainda mais importante na terceira idade.",
    },
    {
      img: "/contentThumb2.png",
      title: "A Importância da Atividade Física na Terceira Idade ",
      description:
        "A hipertensão arterial é uma condição comum entre idosos, mas pode ser controlada com hábitos saudáveis. Alimentação equilibrada, prática de exercícios físicos e controle do estresse são fatores fundamentais para manter a pressão dentro dos níveis ideais. ",
    },
    {
      img: "/contentThumb3.png",
      title: "Dicas para uma Alimentação Equilibrada na Maturidade ",
      description:
        "Prefira refeições leves e ricas em nutrientes. Evite alimentos ultraprocessados e priorize itens naturais como frutas, legumes, cereais integrais e proteínas magras. A hidratação também é crucial: beber água ao longo do dia ajuda no funcionamento do organismo.",
    },
  ];
  return (
    <PageDiv auth>
      <PageMain className={"gap-10"}>
        <section className="flex flex-col items-center py-10 gap-5">
          <div className="flex flex-col items-center justify-center w-100 gap-5 text-(--mainColor border-b-3 pb-2 border-(--bgColor3)">
            <FontAwesomeIcon
              icon={faBook}
              className="w-10! h-10! text-(--mainColor)"
            />
            <H1>
              Conteúdos <br /> Educativos
            </H1>
          </div>
        </section>

        <section className="flex flex-col gap-10 w-100 h-mx">
          {cards.map((card) => {
            return (
              <article
                key={card.title}
                className="flex flex-col p-6 w-100 h-max border-4 rounded-xl border-(--mainColor)"
              >
                <Image
                  src={card.img}
                  alt="Casal de idosos juntos e abraçados."
                  width={1000}
                  height={1000}
                  loading="eager"
                  className="w-100! h100!"
                />

                <H2 className={"text-(--txtColor6)!"}>{card.title}</H2>

                <P className={"text-(--txtColor4)!"}>{card.description}</P>
              </article>
            );
          })}
        </section>
      </PageMain>
    </PageDiv>
  );
}

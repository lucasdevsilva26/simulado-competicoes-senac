import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faEye } from "@fortawesome/free-solid-svg-icons";
import H2 from "../allPages/H2";
import P from "../allPages/P";

export default function HomeSection2() {
  const cards = [
    {
      icon: faBullseye,
      title: "Missão",
      text: "Tornar o cuidado com a saúde mais acessível, seguro e eficiente para a população idosa e seus cuidadores, conectando pessoas e profissionais de forma humanizada por meio da tecnologia.",
    },
    {
      icon: faEye,
      title: "Visão",
      text: "Tornar o cuidado com a saúde mais acessível, seguro e eficiente para a população idosa e seus cuidadores, Ser reconhecida como a principal plataforma digital de apoio à saúde da pessoa idosa no Brasil, promovendo inclusão, prevenção e bem-estar por meio da inovação tecnológica e do cuidado empático. pessoas e profissionais de forma humanizada por meio da tecnologia.",
    },
  ];
  return (
    <section className="flex flex-col items-center px-20 gap-10 w-full h-max py-10">
      {cards.map((card) => {
        return (
          <article
            key={card.title}
            className="flex flex-col items-center justify-center px-5 gap-6 w-100 h-130 border-4 border-(--mainColor) rounded-2xl"
          >
            <div className="flex flex-col items-center justify-center gap-2">
              <FontAwesomeIcon
                icon={card.icon}
                className="w-25! h-25! text-(--mainColor)"
              />

              <H2>{card.title}</H2>
            </div>

            <P>{card.text}</P>
          </article>
        );
      })}
    </section>
  );
}

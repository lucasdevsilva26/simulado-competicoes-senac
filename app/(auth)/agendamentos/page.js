import PageMain from "../../components/allPages/PageMain";
import PageDiv from "../../components/allPages/PageDiv";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import H1 from "../../components/allPages/H1";
import { faStethoscope } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  return (
    <PageDiv auth>
      <PageMain className={"gap-10"}>
        <section className="flex flex-col items-center py-10 gap-5">
          <div className="flex flex-col items-center justify-center w-100 gap-5 text-(--mainColor border-b-3 pb-2 border-(--bgColor3)">
            <FontAwesomeIcon
              icon={faStethoscope}
              className="w-10! h-10! text-(--mainColor)"
            />
            <H1>Agendamentos</H1>
          </div>
        </section>
      </PageMain>
    </PageDiv>
  );
}

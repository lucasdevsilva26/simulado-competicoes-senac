import PageMain from "../../components/allPages/PageMain";
import PageDiv from "../../components/allPages/PageDiv";
import LandingSection1 from "../../components/landing/LandingSection1";

export default function Home() {
  return (
    <PageDiv auth>
      <PageMain className={"gap-10"}>
        <LandingSection1 />
      </PageMain>
    </PageDiv>
  );
}

import PageMain from "../components/allPages/PageMain";
import PageDiv from "../components/allPages/PageDiv";
import HomeSection1 from "../components/home/HomeSection1";
import HomeSection2 from "../components/home/HomeSection2";

export default function Home() {
  return (
    <PageDiv>
      <PageMain className={"gap-10"}>
        <HomeSection1 />
        <HomeSection2 />
      </PageMain>
    </PageDiv>
  );
}

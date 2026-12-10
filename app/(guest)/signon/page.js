import PageMain from "../../components/allPages/PageMain";
import PageDiv from "../../components/allPages/PageDiv";
import SignonForm from "../../components/allPages/SignonForm";

export default function Home() {
  return (
    <PageDiv>
      <PageMain className={"items-center! justify-center! p-4"}>
        <SignonForm />
      </PageMain>
    </PageDiv>
  );
}

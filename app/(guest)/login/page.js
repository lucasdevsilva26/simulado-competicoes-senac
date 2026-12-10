import PageMain from "../../components/allPages/PageMain";
import PageDiv from "../../components/allPages/PageDiv";
import LoginForm from "../../components/allPages/LoginForm";

export default function Home() {
  return (
    <PageDiv>
      <PageMain className={"items-center! justify-center! p-4"}>
        <LoginForm />
      </PageMain>
    </PageDiv>
  );
}

import { Suspense } from "react";
import Header from "./Header";
import P from "./P";
import { verifyToken } from "../../../lib/auth";
import { redirect } from "next/navigation";
import Footer from "./Footer";

async function Content({ children, className, auth = false }) {
  const sessao = await verifyToken();

  if (auth && !sessao) {
    redirect("/");
  } else if (!auth && sessao) {
    redirect("landing");
  }

  return (
    <div
      className={
        "flex flex-col flex-1 items-center justify-center bg-(--bgColor2) relative text-(--txtColor6) text-xl! font-bold! " +
        className
      }
    >
      <Header auth={auth} sessao={sessao} />
      {children}
      <Footer />
    </div>
  );
}

export default function PageDiv({ children, className, auth }) {
  return (
    <Suspense
      fallback={
        <P
          className={
            "flex items-center justify-center w-screen h-screen text-xl font-bold"
          }
        >
          Carregando...
        </P>
      }
    >
      {
        <Content className={className} auth={auth}>
          {children}
        </Content>
      }
    </Suspense>
  );
}

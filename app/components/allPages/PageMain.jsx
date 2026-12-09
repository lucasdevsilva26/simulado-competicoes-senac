export default function PageMain({ children, className }) {
  return (
    <main
      className={
        "flex flex-1 w-full max-w-3xl flex-col items-center justify-between pt-20 bg-(--bgColor1) relative " +
        className
      }
    >
      {children}
    </main>
  );
}

export default function H1({ children, className }) {
  return (
    <h1 className={"text-4xl text-(--txtColor6) " + className}>{children}</h1>
  );
}

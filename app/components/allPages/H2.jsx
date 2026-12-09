export default function H2({ children, className }) {
  return (
    <h2 className={"text-4xl text-(--txtColor5) " + className}>{children}</h2>
  );
}

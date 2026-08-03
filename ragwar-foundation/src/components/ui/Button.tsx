import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-blue-700 text-white hover:bg-blue-800"
      : "border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white";

  return (
    <Link
      href={href}
      className={`inline-flex rounded-lg px-6 py-3 font-semibold transition ${styles}`}
    >
      {children}
    </Link>
  );
}
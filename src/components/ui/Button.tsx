import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  to: string;
  children: ReactNode;
  variante?: "plein" | "contour" | "clair";
}

const styles = {
  plein: "bg-prune text-pierre hover:bg-encre",
  contour: "border border-encre hover:bg-encre hover:text-pierre",
  clair: "bg-pierre text-encre hover:bg-rose",
};

export default function Button({ to, children, variante = "plein" }: Props) {
  return (
    <Link to={to} className={`inline-block rounded-full px-8 py-3 font-normal transition-colors ${styles[variante]}`}>
      {children}
    </Link>
  );
}

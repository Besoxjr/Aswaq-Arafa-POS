import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  className = "",
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={`bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-xl transition ${className}`}
    >
      {children}
    </button>
  );
}
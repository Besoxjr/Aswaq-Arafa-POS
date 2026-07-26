import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  className = "",
  ...props
}: Props) {
  return (
    <input
      {...props}
      className={`w-full h-12 rounded-xl border border-gray-300 px-4 outline-none focus:border-orange-500 ${className}`}
    />
  );
}
const variants = {
  primary:
    "bg-gradient-to-br from-indigo-400 to-violet-600 text-white shadow-lg shadow-violet-500/30 hover:brightness-110",
  secondary:
    "bg-white text-zinc-700 border border-slate-200 hover:bg-slate-50",
};

export default function Button({
  type = "button",
  variant = "primary",
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3 text-[15px] font-semibold leading-none transition duration-150 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

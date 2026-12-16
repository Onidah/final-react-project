export default function Button({ type, onClick, children }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="flex shrink-0 items-center justify-center gap-2 px-6 py-3 rounded-full text-[15px] font-medium leading-none tracking-[-0.01em] cursor-pointer transition-colors duration-150 bg-white text-[#181920] hover:bg-white/95 first:bg-[#181920] first:text-white first:hover:bg-[#232530]  "
    >
      {children}
    </button>
  );
}

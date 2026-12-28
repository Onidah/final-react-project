export default function Select({
  id,
  value,
  onChange,
  options,
  className = "",
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className={`rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-zinc-900 outline-none transition-colors focus:border-violet-500 ${className}`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

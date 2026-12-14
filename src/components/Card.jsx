export default function Card({ vlera, etiketa, gradient }) {
  return (
    <div
      className={`rounded-3xl bg-gradient-to-br ${gradient} px-6 py-5 text-white shadow-md`}
    >
      <div className="text-4xl font-extrabold leading-none">{vlera}</div>
      <div className="mt-1 text-sm text-white/85">{etiketa}</div>
    </div>
  );
}
function TopicItem({ topic, onToggle, onChangeField }) {
  return (
    <div className="py-4 border-b border-slate-100 last:border-b-0">
      <label className="flex items-center gap-3 cursor-pointer select-none mb-3">
        <input
          type="checkbox"
          checked={topic.completed}
          onChange={() => onToggle(topic.id)}
          className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
        />
        <span
          className={`text-sm ${
            topic.completed
              ? "line-through text-slate-400"
              : "text-slate-800"
          }`}
        >
          <span className="font-semibold">{topic.week}:</span> {topic.title}
        </span>
      </label>

      <div className="pl-7 space-y-2.5">
        <input
          type="text"
          value={topic.material}
          onChange={(e) => onChangeField(topic.id, "material", e.target.value)}
          placeholder="Materiali (link ose përshkrim)"
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
        />

        <input
          type="text"
          value={topic.homework}
          onChange={(e) => onChangeField(topic.id, "homework", e.target.value)}
          placeholder="Detyra për këtë temë"
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
        />
      </div>
    </div>
  );
}

export default TopicItem;

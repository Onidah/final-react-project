function TopicItem({ topic, onToggle, onChangeField }) {
  return (
    <div className="border-b border-slate-100 py-4 last:border-b-0">
      <label className="mb-3 flex cursor-pointer select-none items-center gap-3">
        <input
          type="checkbox"
          checked={topic.completed}
          onChange={() => onToggle(topic.id)}
          className="h-4 w-4 cursor-pointer rounded accent-indigo-600"
        />
        <span
          className={`text-sm ${
            topic.completed
              ? "text-slate-400 line-through"
              : "text-slate-800"
          }`}
        >
          <span className="font-semibold">{topic.week}:</span> {topic.title}
        </span>
      </label>

      <div className="space-y-2.5 pl-7">
        <input
          type="text"
          value={topic.material}
          onChange={(e) => onChangeField(topic.id, "material", e.target.value)}
          placeholder="Materiali (link ose përshkrim)"
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        />

        <input
          type="text"
          value={topic.homework}
          onChange={(e) => onChangeField(topic.id, "homework", e.target.value)}
          placeholder="Detyra për këtë temë"
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>
    </div>
  );
}

export default TopicItem;

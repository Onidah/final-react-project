import TopicItem from "./TopicItem";

function TopicTracker({ groupName, topics, onToggle, onChangeField }) {
  const completedCount = topics.filter((t) => t.completed).length;
  const percentage =
    topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
      <h2 className="mb-3 text-lg font-bold text-slate-900">
        {groupName} – {percentage}% e kursit
      </h2>

      <div className="mb-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mb-5 text-xs text-slate-500">
        Shënoni temën si të përfunduar pas orës; përqindja llogaritet
        automatikisht.
      </p>

      <div>
        {topics.map((topic) => (
          <TopicItem
            key={topic.id}
            topic={topic}
            onToggle={onToggle}
            onChangeField={onChangeField}
          />
        ))}
      </div>
    </div>
  );
}

export default TopicTracker;

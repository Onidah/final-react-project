import TopicItem from "./TopicItem";

function TopicTracker({ groupName, topics, onToggle, onChangeField }) {
  const completedCount = topics.filter((t) => t.completed).length;
  const percentage =
    topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
      <h2 className="text-lg font-bold text-slate-900 mb-3">
        {groupName} – {percentage}% e kursit
      </h2>

      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-xs text-slate-500 mb-5">
        Shënoni temën si të përfunduar pas orës; përqindja llogaritet automatikisht.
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

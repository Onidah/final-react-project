import { useState } from "react";
import Button from "../components/Button";
import InstructorProgressBoard from "../components/InstructorProgressBoard";
import AttendanceTracker from "../components/AttendanceTracker";
import TopicTracker from "../components/TopicTracker";

const TABS = ["Ecuria", "Tema & Materialet", "Prezenca"];

export default function Instructor({
  groups,
  getGroupStats,
  onToggleGroupTopic,
  onUpdateGroupTopicField,
  onToggleAttendance,
}) {
  const [activeTab, setActiveTab] = useState("Prezenca");
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id ?? "");

  const selectedGroup = groups.find((g) => g.id === Number(selectedGroupId));
  const stats = selectedGroup ? getGroupStats(selectedGroup) : null;

  return (
    <main className="min-h-screen">
      <div className="flex flex-wrap items-center gap-3 px-4 pt-5 sm:px-8">
        {TABS.map((tab) => (
          <Button
            key={tab}
            type="button"
            variant={activeTab === tab ? "primary" : "secondary"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </Button>
        ))}
      </div>

      {activeTab === "Ecuria" && (
        <InstructorProgressBoard
          groups={groups}
          getGroupStats={getGroupStats}
        />
      )}

      {activeTab === "Tema & Materialet" && (
        <div className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-8">
          <div className="flex items-center gap-3">
            <label
              htmlFor="topic-group-select"
              className="text-[15px] font-medium text-zinc-900"
            >
              Grupi:
            </label>
            <select
              id="topic-group-select"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(Number(e.target.value))}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[14px] font-medium text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} – {getGroupStats(g).courseName}
                </option>
              ))}
            </select>
          </div>

          {selectedGroup && stats && (
            <TopicTracker
              groupName={selectedGroup.name}
              topics={stats.topics}
              onToggle={(topicId) =>
                onToggleGroupTopic(selectedGroup.id, topicId)
              }
              onChangeField={(topicId, field, value) =>
                onUpdateGroupTopicField(selectedGroup.id, topicId, field, value)
              }
            />
          )}
        </div>
      )}

      {activeTab === "Prezenca" && (
        <AttendanceTracker
          groups={groups}
          getGroupStats={getGroupStats}
          onToggleAttendance={onToggleAttendance}
        />
      )}
    </main>
  );
}

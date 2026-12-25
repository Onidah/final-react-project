import { useState } from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";
import AttendanceTracker from "../components/AttendanceTracker";
import TopicTracker from "../components/TopicTracker";

const TABS = ["Ecuria", "Tema & Materialet", "Prezenca"];

const initialTopics = [
  {
    id: 1,
    week: "Java 1",
    title: "HTML & JS bazat",
    completed: true,
    material: "",
    homework: "",
  },
  {
    id: 2,
    week: "Java 2",
    title: "Komponentet",
    completed: true,
    material: "",
    homework: "",
  },
  {
    id: 3,
    week: "Java 3",
    title: "Props & State",
    completed: true,
    material: "",
    homework: "",
  },
  {
    id: 4,
    week: "Java 4",
    title: "Events",
    completed: true,
    material: "",
    homework: "",
  },
  {
    id: 5,
    week: "Java 5",
    title: "React Hooks",
    completed: true,
    material: "",
    homework: "",
  },
  {
    id: 6,
    week: "Java 6",
    title: "React Router",
    completed: false,
    material: "",
    homework: "",
  },
  {
    id: 7,
    week: "Java 7",
    title: "Tailwind CSS",
    completed: false,
    material: "",
    homework: "",
  },
  {
    id: 8,
    week: "Java 8",
    title: "Projekti Final",
    completed: false,
    material: "",
    homework: "",
  },
];

export default function Instructor() {
  const [activeTab, setActiveTab] = useState("Prezenca");
  const [topics, setTopics] = useState(initialTopics);

  const handleToggle = (id) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === id ? { ...topic, completed: !topic.completed } : topic
      )
    );
  };

  const handleChangeField = (id, field, value) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === id ? { ...topic, [field]: value } : topic
      )
    );
  };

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

      {activeTab === "Ecuria" && <CardHolder />}

      {activeTab === "Tema & Materialet" && (
        <div className="px-4 py-6 sm:px-8">
          <TopicTracker
            groupName="Grupi A"
            topics={topics}
            onToggle={handleToggle}
            onChangeField={handleChangeField}
          />
        </div>
      )}

      {activeTab === "Prezenca" && <AttendanceTracker />}
    </main>
  );
}

import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import Instructor from "./pages/Instructor";
import Student from "./pages/Student";

const initialInstructors = [
  { id: 1, name: "Arben Krasniqi" },
  { id: 2, name: "Elira Hoxha" },
];

const initialCourses = [
  {
    id: 1,
    name: "React Frontend",
    topics: [
      { id: 101, week: "Java 1", title: "HTML & JS bazat" },
      { id: 102, week: "Java 2", title: "Komponentet" },
      { id: 103, week: "Java 3", title: "Props & State" },
      { id: 104, week: "Java 4", title: "Events" },
      { id: 105, week: "Java 5", title: "React Hooks" },
      { id: 106, week: "Java 6", title: "Routing" },
      { id: 107, week: "Java 7", title: "API & Fetch" },
      { id: 108, week: "Java 8", title: "Projekti final" },
    ],
  },
  {
    id: 2,
    name: "Web Design me CSS",
    topics: [
      { id: 201, week: "Java 1", title: "Box model" },
      { id: 202, week: "Java 2", title: "Flexbox" },
      { id: 203, week: "Java 3", title: "Responsive design" },
      { id: 204, week: "Java 4", title: "CSS Grid" },
      { id: 205, week: "Java 5", title: "Animacione" },
      { id: 206, week: "Java 6", title: "Projekti final" },
    ],
  },
];

const initialGroups = [
  {
    id: 1,
    name: "Grupi A",
    courseId: 1,
    instructorId: 1,
    days: ["Hën", "Mër"],
    start: "18:00",
    end: "20:00",
    room: "Salla 1",
    students: [
      { id: 1, name: "Drita Berisha" },
      { id: 2, name: "Leart Gashi" },
    ],
    topicProgress: {
      101: { completed: true, material: "", homework: "" },
      102: { completed: true, material: "", homework: "" },
      103: { completed: true, material: "", homework: "" },
      104: { completed: true, material: "", homework: "" },
      105: { completed: true, material: "", homework: "" },
      106: { completed: false, material: "", homework: "" },
      107: { completed: false, material: "", homework: "" },
      108: { completed: false, material: "", homework: "" },
    },
    attendance: {
      "2026-12-23": { 1: true, 2: false },
    },
  },
  {
    id: 2,
    name: "Grupi B",
    courseId: 2,
    instructorId: 2,
    days: ["Mar", "Enj"],
    start: "10:00",
    end: "12:00",
    room: "Salla 2",
    students: [
      { id: 3, name: "Rina Krasniqi" },
      { id: 4, name: "Donat Morina" },
    ],
    topicProgress: {
      201: { completed: true, material: "", homework: "" },
      202: { completed: true, material: "", homework: "" },
      203: { completed: true, material: "", homework: "" },
      204: { completed: false, material: "", homework: "" },
      205: { completed: false, material: "", homework: "" },
      206: { completed: false, material: "", homework: "" },
    },
    attendance: {},
  },
];

function App() {
  const [instructors] = useState(initialInstructors);
  const [courses, setCourses] = useState(initialCourses);
  const [groups, setGroups] = useState(initialGroups);

  function addCourse(name) {
    setCourses((prev) => [...prev, { id: Date.now(), name, topics: [] }]);
  }

  function addTopic(courseId, title) {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const newTopic = {
          id: Date.now(),
          week: `Java ${c.topics.length + 1}`,
          title,
        };
        return { ...c, topics: [...c.topics, newTopic] };
      })
    );
  }

  function addGroup(data) {
    const conflict = groups.find((g) => {
      const shareDay = g.days.some((d) => data.days.includes(d));
      const overlap = data.start < g.end && g.start < data.end;
      const sameResource =
        g.instructorId === data.instructorId ||
        g.room.toLowerCase() === data.room.toLowerCase();
      return shareDay && overlap && sameResource;
    });

    if (conflict) {
      const reason =
        conflict.instructorId === data.instructorId ? "Instruktori" : "Salla";
      return `${reason} është i zënë me ${conflict.name} (${conflict.days.join(
        "/"
      )} ${conflict.start}–${conflict.end}).`;
    }

    setGroups((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...data,
        students: [],
        topicProgress: {},
        attendance: {},
      },
    ]);
    return null;
  }

  function deleteGroup(id) {
    setGroups((prev) => prev.filter((g) => g.id !== id));
  }

  function toggleGroupTopic(groupId, topicId) {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const current = g.topicProgress[topicId] || {
          completed: false,
          material: "",
          homework: "",
        };
        return {
          ...g,
          topicProgress: {
            ...g.topicProgress,
            [topicId]: { ...current, completed: !current.completed },
          },
        };
      })
    );
  }

  function updateGroupTopicField(groupId, topicId, field, value) {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const current = g.topicProgress[topicId] || {
          completed: false,
          material: "",
          homework: "",
        };
        return {
          ...g,
          topicProgress: {
            ...g.topicProgress,
            [topicId]: { ...current, [field]: value },
          },
        };
      })
    );
  }

  function toggleAttendance(groupId, date, studentId) {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const dateRecord = g.attendance[date] || {};
        return {
          ...g,
          attendance: {
            ...g.attendance,
            [date]: {
              ...dateRecord,
              [studentId]: !dateRecord[studentId],
            },
          },
        };
      })
    );
  }

  function registerStudent(groupId, studentName) {
    const newStudent = { id: Date.now(), name: studentName };
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId ? { ...g, students: [...g.students, newStudent] } : g
      )
    );
  }

  function getGroupStats(group) {
    const course = courses.find((c) => c.id === group.courseId);
    const instructor = instructors.find((i) => i.id === group.instructorId);
    const topics = course ? course.topics : [];

    const completedCount = topics.filter(
      (t) => group.topicProgress[t.id]?.completed
    ).length;

    const progress =
      topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

    const nextTopic =
      topics.find((t) => !group.topicProgress[t.id]?.completed)?.title ||
      (topics.length > 0 ? "Të gjitha të përfunduara" : "Pa tema");

    return {
      courseName: course?.name ?? "—",
      instructorName: instructor?.name ?? "—",
      progress,
      nextTopic,
      topics: topics.map((t) => ({
        ...t,
        completed: group.topicProgress[t.id]?.completed ?? false,
        material: group.topicProgress[t.id]?.material ?? "",
        homework: group.topicProgress[t.id]?.homework ?? "",
      })),
    };
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50/60 to-indigo-100/50 text-zinc-900 selection:bg-violet-600 selection:text-white md:flex-row">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-purple-400/15 blur-[110px]" />

      <div className="relative z-10">
        <Navbar />
      </div>

      <div className="relative z-10 flex-1 px-4 py-6 sm:px-8">
        <Routes>
          <Route
            path="/"
            element={
              <Admin
                courses={courses}
                groups={groups}
                instructors={instructors}
                getGroupStats={getGroupStats}
                onAddCourse={addCourse}
                onAddTopic={addTopic}
                onAddGroup={addGroup}
                onDeleteGroup={deleteGroup}
              />
            }
          />
          <Route
            path="/instructor"
            element={
              <Instructor
                groups={groups}
                getGroupStats={getGroupStats}
                onToggleGroupTopic={toggleGroupTopic}
                onUpdateGroupTopicField={updateGroupTopicField}
                onToggleAttendance={toggleAttendance}
              />
            }
          />
          <Route
            path="/register"
            element={
              <Student
                groups={groups}
                getGroupStats={getGroupStats}
                onRegisterStudent={registerStudent}
              />
            }
          />
        </Routes>
      </div>
    </main>
  );
}

export default App;

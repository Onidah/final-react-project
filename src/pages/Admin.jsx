import { useState } from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";
import CourseForm from "../components/CourseForm";
import CourseList from "../components/CourseList";
import GroupForm from "../components/GroupForm";
import GroupList from "../components/GroupList";

const t = (id, title) => ({ id, title });

const initialCourses = [
  {
    id: 1,
    name: "React Frontend",
    topics: [
      t(1, "HTML & JS bazat"),
      t(2, "Komponentet"),
      t(3, "Props & State"),
      t(4, "Events"),
      t(5, "React Hooks"),
      t(6, "Routing"),
      t(7, "API & Fetch"),
      t(8, "Projekti final"),
    ],
  },
  {
    id: 2,
    name: "Web Design me CSS",
    topics: [
      t(1, "Box model"),
      t(2, "Flexbox"),
      t(3, "Responsive design"),
      t(4, "CSS Grid"),
      t(5, "Animacione"),
      t(6, "Projekti final"),
    ],
  },
];

const instructors = [
  { id: 1, name: "Arben Krasniqi" },
  { id: 2, name: "Elira Hoxha" },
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
    students: 2,
    progress: 63,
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
    students: 2,
    progress: 50,
  },
];

function Admin() {
  const [tab, setTab] = useState("dashboard");
  const [courses, setCourses] = useState(initialCourses);
  const [groups, setGroups] = useState(initialGroups);

  function addCourse(name) {
    setCourses((prev) => [...prev, { id: Date.now(), name, topics: [] }]);
  }

  function addTopic(courseId, title) {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, topics: [...c.topics, { id: Date.now(), title }] }
          : c
      )
    );
  }

  // kthen tekst gabimi nëse ka përplasje, ose null nëse është ok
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
      { id: Date.now(), ...data, students: 0, progress: 0 },
    ]);
    return null;
  }

  function deleteGroup(id) {
    setGroups((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <main>
      <div className="flex items-center gap-3 px-4 pt-5 sm:px-8">
        <Button
          variant={tab === "dashboard" ? "primary" : "secondary"}
          onClick={() => setTab("dashboard")}
        >
          Dashboard
        </Button>
        <Button
          variant={tab === "kurset" ? "primary" : "secondary"}
          onClick={() => setTab("kurset")}
        >
          Kurset
        </Button>
        <Button
          variant={tab === "grupet" ? "primary" : "secondary"}
          onClick={() => setTab("grupet")}
        >
          Grupet
        </Button>
      </div>

      <div className="px-4 pb-10 pt-4 sm:px-8">
        {tab === "dashboard" && <CardHolder />}

        {tab === "kurset" && (
          <div className="max-w-4xl space-y-4">
            <CourseForm onAddCourse={addCourse} />
            <CourseList courses={courses} onAddTopic={addTopic} />
          </div>
        )}

        {tab === "grupet" && (
          <div className="max-w-5xl space-y-4">
            <GroupForm
              courses={courses}
              instructors={instructors}
              onAddGroup={addGroup}
            />
            <GroupList
              groups={groups}
              courses={courses}
              instructors={instructors}
              onDelete={deleteGroup}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default Admin;
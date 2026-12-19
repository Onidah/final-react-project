import { useState } from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";
import CourseForm from "../components/CourseForm";
import CourseList from "../components/CourseList";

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

function Admin() {
  const [tab, setTab] = useState("dashboard");
  const [courses, setCourses] = useState(initialCourses);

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

        {tab === "grupet" && <p className="text-zinc-700">Grupet (së shpejti)</p>}
      </div>
    </main>
  );
}

export default Admin;
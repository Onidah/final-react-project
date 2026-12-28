import { useState } from "react";
import Button from "../components/Button";
import CardHolder from "../components/CardHolder";
import CourseForm from "../components/CourseForm";
import CourseList from "../components/CourseList";
import GroupForm from "../components/GroupForm";
import GroupList from "../components/GroupList";

function Admin({
  courses,
  groups,
  instructors,
  getGroupStats,
  onAddCourse,
  onAddTopic,
  onAddGroup,
  onDeleteGroup,
}) {
  const [tab, setTab] = useState("dashboard");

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
        {tab === "dashboard" && (
          <CardHolder groups={groups} getGroupStats={getGroupStats} />
        )}

        {tab === "kurset" && (
          <div className="max-w-4xl space-y-4">
            <CourseForm onAddCourse={onAddCourse} />
            <CourseList courses={courses} onAddTopic={onAddTopic} />
          </div>
        )}

        {tab === "grupet" && (
          <div className="max-w-5xl space-y-4">
            <GroupForm
              courses={courses}
              instructors={instructors}
              onAddGroup={onAddGroup}
            />
            <GroupList
              groups={groups}
              courses={courses}
              instructors={instructors}
              getGroupStats={getGroupStats}
              onDelete={onDeleteGroup}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default Admin;

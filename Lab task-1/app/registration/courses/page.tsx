import Link from "next/link";
import { courses } from "../../data";

export default function CoursesPage() {
  return (
    <section>
      <div className="section-heading">
        <div><p className="eyebrow">Fall semester</p><h1>Available Courses</h1></div>
        <span className="count">{courses.length} courses</span>
      </div>
      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.code}>
            <div className="course-top"><span>{course.code}</span><strong>{course.credits} cr</strong></div>
            <h2>{course.name}</h2>
            <p>{course.prereq.length ? `Prerequisite: ${course.prereq.join(", ")}` : "No prerequisite"}</p>
            <div className="seat-row"><span>{course.enrolled}/40 seats filled</span><Link href={`/registration/courses/${course.code.replaceAll(" ", "-")}`}>View</Link></div>
          </article>
        ))}
      </div>
    </section>
  );
}

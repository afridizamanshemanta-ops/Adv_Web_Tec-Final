import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, MAX_SEATS } from "../../../data";

export default async function CourseDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const courseCode = code.replaceAll("-", " ");
  const course = courses.find((item) => item.code === courseCode);
  if (!course) notFound();
  const seatsLeft = MAX_SEATS - course.enrolled;

  return (
    <article className="detail-card">
      <Link className="back-link" href="/registration/courses">← Back to courses</Link>
      <p className="eyebrow">Course details</p>
      <h1>{course.name}</h1>
      <p className="detail-code">{course.code}</p>
      <div className="detail-grid">
        <div><span>Credits</span><strong>{course.credits}</strong></div>
        <div><span>Prerequisites</span><strong>{course.prereq.join(", ") || "None"}</strong></div>
        <div><span>Seats left</span><strong>{seatsLeft}</strong></div>
      </div>
      <Link className="primary-button" href="/registration/register">Register for this course</Link>
    </article>
  );
}

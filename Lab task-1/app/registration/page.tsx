import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "../data";

export default function RegistrationHome() {
  return (
    <div className="content-grid">
      <section className="card">
        <p className="eyebrow">Registration dashboard</p>
        <h1>{student.name}</h1>
        <p>Student ID: <strong>{student.id}</strong></p>
        <h2>Completed Courses</h2>
        <div className="pill-list">{student.completed.map((course) => <span className="pill" key={course}>{course}</span>)}</div>
      </section>
      <section className="card">
        <h2>Registration Rules</h2>
        <ol>
          <li>A course cannot be registered twice.</li>
          <li>All prerequisites must be completed.</li>
          <li>Maximum {MAX_SEATS} students per course.</li>
          <li>Total registered credits cannot exceed {MAX_CREDITS}.</li>
        </ol>
        <Link className="primary-button" href="/registration/courses">View Courses</Link>
      </section>
    </div>
  );
}

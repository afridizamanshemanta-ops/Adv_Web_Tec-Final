import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Student portal</p>
        <h1>AIUB Course Registration</h1>
        <p className="welcome">Welcome, <strong>{student.name}</strong></p>
        <div className="student-card">
          <span>Student ID</span>
          <strong>{student.id}</strong>
        </div>
      </section>

      <section className="content-grid">
        <div className="card">
          <h2>Completed Courses</h2>
          <div className="pill-list">
            {student.completed.map((course) => <span className="pill" key={course}>{course}</span>)}
          </div>
        </div>
        <div className="card">
          <h2>Registration Rules</h2>
          <ol>
            <li>A course cannot be registered twice.</li>
            <li>All prerequisites must be completed.</li>
            <li>Maximum {MAX_SEATS} students per course.</li>
            <li>Total registered credits cannot exceed {MAX_CREDITS}.</li>
          </ol>
          <Link className="primary-button" href="/registration/register">Start Registration</Link>
        </div>
      </section>
    </main>
  );
}

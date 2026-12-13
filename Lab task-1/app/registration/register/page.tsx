"use client";

import { useState } from "react";
import { courses, MAX_CREDITS, MAX_SEATS, student } from "../../data";

type Result = { type: "success" | "error"; title: string; message: string } | null;

export default function RegisterPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<Result>(null);

  function toggle(code: string) {
    setSelected((current) => current.includes(code) ? current.filter((item) => item !== code) : [...current, code]);
  }

  function validate() {
    if (!selected.length) {
      setResult({ type: "error", title: "No course selected", message: "Please select at least one course." });
      return;
    }
    for (const code of selected) {
      const course = courses.find((item) => item.code === code)!;
      if (student.completed.includes(code)) {
        setResult({ type: "error", title: "Duplicate Course", message: `You have already completed ${course.code}.` });
        return;
      }
      const missing = course.prereq.filter((item) => !student.completed.includes(item));
      if (missing.length) {
        setResult({ type: "error", title: "Prerequisite Missing", message: `Complete ${missing.join(", ")} before registering for ${course.code}.` });
        return;
      }
      if (course.enrolled >= MAX_SEATS) {
        setResult({ type: "error", title: "Course Full", message: `${course.code} has reached the maximum seat capacity.` });
        return;
      }
    }
    const credits = selected.reduce((total, code) => total + (courses.find((item) => item.code === code)?.credits ?? 0), 0);
    if (credits > MAX_CREDITS) {
      setResult({ type: "error", title: "Credit Limit Exceeded", message: `You selected ${credits} credits. The limit is ${MAX_CREDITS}.` });
      return;
    }
    setResult({ type: "success", title: "Registration Successful", message: `Selected ${selected.length} course(s), totaling ${credits} credits.` });
  }

  const credits = selected.reduce((total, code) => total + (courses.find((item) => item.code === code)?.credits ?? 0), 0);

  return (
    <section>
      <div className="section-heading">
        <div><p className="eyebrow">Course selection</p><h1>Register Courses</h1></div>
        <div className="credit-summary"><span>{credits}</span> / {MAX_CREDITS} credits</div>
      </div>
      {result && <div className={`result ${result.type}`}><strong>{result.title}</strong><span>{result.message}</span></div>}
      <div className="registration-list">
        {courses.map((course) => {
          const unavailable = course.enrolled >= MAX_SEATS;
          const missing = course.prereq.some((item) => !student.completed.includes(item));
          const checked = selected.includes(course.code);
          return (
            <label className={`registration-row ${checked ? "selected" : ""}`} key={course.code}>
              <input type="checkbox" checked={checked} onChange={() => toggle(course.code)} />
              <div><strong>{course.code}</strong><span>{course.name}</span></div>
              <span className="credit-badge">{course.credits} cr</span>
              <span className={`status ${unavailable ? "full" : missing ? "prereq" : "open"}`}>
                {unavailable ? "Full" : missing ? "Prerequisite required" : "Available"}
              </span>
            </label>
          );
        })}
      </div>
      <button className="primary-button submit-button" onClick={validate}>Submit Registration</button>
    </section>
  );
}

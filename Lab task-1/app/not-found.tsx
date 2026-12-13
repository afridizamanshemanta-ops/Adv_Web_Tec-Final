import Link from "next/link";

export default function NotFound() {
  return <main className="page-shell not-found"><h1>404</h1><p>Course not found.</p><Link className="primary-button" href="/registration/courses">Back to courses</Link></main>;
}

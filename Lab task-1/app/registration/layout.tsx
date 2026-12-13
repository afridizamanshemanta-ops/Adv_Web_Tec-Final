import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav className="top-nav">
        <Link className="brand" href="/"><span className="brand-mark">A</span> AIUB Registration</Link>
        <div className="nav-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>
      <main className="page-shell">{children}</main>
    </>
  );
}

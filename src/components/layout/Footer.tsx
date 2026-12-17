import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap gap-5 text-sm text-muted-foreground">
        <Link className="font-bold mr-auto" to="/">
          EduCore
        </Link>
        <Link to="/courses">Courses</Link>
        <Link to="/tracks">Learning tracks</Link>
      </div>
    </footer>
  );
}

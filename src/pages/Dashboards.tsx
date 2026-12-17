import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FilePenLine, ArrowRight, Plus } from 'lucide-react';
import type { CourseDto, UserDto } from '@/src/types/lms';
import { useAuth } from '@/src/context/AuthContext';
import { courseService } from '@/src/services/courseService';
import { readStorage } from '@/src/services/storage';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Card } from '@/src/components/ui/Card';
import { Progress } from '@/src/components/ui/Progress';
import { CourseVisual } from '@/src/components/courses/CourseVisual';

const shell = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-8';
function Welcome({ user, summary }: { user: UserDto; summary: string }) {
  const student = user.role === 'student';
  const Icon = student ? BookOpen : FilePenLine;
  return (
    <div
      className={
        'relative overflow-hidden rounded-2xl p-7 sm:p-10 text-white bg-gradient-to-br ' +
        (student ? 'from-blue-950 to-blue-700' : 'from-slate-950 to-teal-800')
      }
    >
      <Icon aria-hidden className="absolute -right-4 -bottom-8 size-52 opacity-10 -rotate-12" />
      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-widest">
          {student ? 'Student dashboard' : 'Lecturer dashboard'}
        </p>
        <h1 className="mt-4 font-bold text-3xl sm:text-4xl tracking-tight">
          {student ? 'My learning' : 'Teaching studio'}
        </h1>
        <p className="mt-3 text-sm break-words">
          Welcome, {user.fullName}. {summary}
        </p>
      </div>
    </div>
  );
}
export function StudentDashboard({ user }: { user: UserDto }) {
  const { enrollments } = useAuth();
  const [courses, setCourses] = useState<CourseDto[]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    courseService
      .getCourses()
      .then(setCourses)
      .catch(() => setFailed(true));
  }, []);
  return (
    <div className={shell}>
      <Welcome user={user} summary="Open a syllabus or explore another subject." />
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <h2 className="text-xl font-bold">My courses ({enrollments.length})</h2>
        <Link
          className="flex gap-2 items-center text-blue-600 dark:text-blue-400 text-sm font-semibold"
          to="/courses"
        >
          Browse courses <ArrowRight size={16} />
        </Link>
      </div>
      {failed ? (
        <p role="alert">Courses could not load. Refresh to try again.</p>
      ) : !courses ? (
        <p role="status">Loading courses…</p>
      ) : !enrollments.length ? (
        <Card className="p-10 text-center">
          <BookOpen className="mx-auto text-blue-500 mb-4" size={36} />
          <h3 className="text-lg font-semibold">Choose your first course</h3>
          <p className="mt-2 mb-6 text-muted-foreground text-sm">
            Your courses and progress will appear here after you enroll.
          </p>
          <Link className="text-blue-600 dark:text-blue-400 font-semibold" to="/tracks">
            Explore learning tracks →
          </Link>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {enrollments.map((e) => {
            const course = courses.find((c) => c.id === e.courseId);
            if (!course)
              return (
                <Card key={e.id} className="p-6">
                  Course unavailable
                </Card>
              );
            return (
              <Card key={e.id} className="overflow-hidden flex flex-col">
                <CourseVisual course={course} />
                <div className="p-5 flex flex-1 flex-col gap-4">
                  <span className="text-xs text-muted-foreground">
                    {course.code} · {course.lessonsCount} lessons
                  </span>
                  <h3 className="font-semibold text-lg mb-auto">{course.title}</h3>
                  <span className="text-sm">{e.progressPercent}% complete</span>
                  <Progress aria-label={course.title} value={e.progressPercent} />
                  <Link
                    className="text-sm font-semibold text-blue-600 dark:text-blue-400"
                    to={'/courses/' + course.slug}
                  >
                    View syllabus →
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

type Draft = { id: string; title: string; outline: string };
const blank = { id: '', title: '', outline: '' };
export function LecturerDashboard({ user }: { user: UserDto }) {
  const key = 'educore_drafts_' + user.id;
  const [drafts, setDrafts] = useState(() => readStorage<Draft[]>(key, []));
  const [editing, setEditing] = useState(blank);
  const [message, setMessage] = useState('');
  function save() {
    const next = { ...editing, title: editing.title.trim(), id: editing.id || crypto.randomUUID() };
    if (!next.title) return;
    const list = [next, ...drafts.filter((d) => d.id !== next.id)];
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      setMessage('Unable to save. Check browser storage.');
      return;
    }
    setDrafts(list);
    setEditing(blank);
    setMessage('Draft saved.');
  }
  return (
    <div className={shell}>
      <Welcome user={user} summary="Plan your courses and organize lessons in private drafts." />
      <div className="grid gap-8 md:grid-cols-2 items-start">
        <Card className="p-6">
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <h2 className="text-xl font-bold">{editing.id ? 'Edit course' : 'New course'}</h2>
            <label className="block text-sm font-medium">
              Course title
              <Input
                className="mt-2"
                placeholder="Introduction to cloud computing"
                required
                maxLength={140}
                value={editing.title}
                onChange={(e) => {
                  setMessage('');
                  setEditing({ ...editing, title: e.target.value });
                }}
              />
            </label>
            <label className="block text-sm font-medium">
              Lesson outline
              <textarea
                className="block mt-2 border border-border rounded-xl p-4 w-full bg-background"
                rows={6}
                placeholder="Enter one lesson per line"
                value={editing.outline}
                onChange={(e) => setEditing({ ...editing, outline: e.target.value })}
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <Button
                disabled={!editing.title.trim()}
                className="bg-teal-700 hover:bg-teal-800 dark:bg-teal-700"
              >
                <Plus size={16} />
                Save draft
              </Button>
              {editing.id && (
                <Button type="button" variant="ghost" onClick={() => setEditing(blank)}>
                  Cancel
                </Button>
              )}
            </div>
            <p role="status" className="text-sm">
              {message}
            </p>
          </form>
        </Card>
        <section className="space-y-4">
          <h2 className="font-bold text-xl">Course drafts ({drafts.length})</h2>
          {!drafts.length && (
            <div className="border border-dashed border-border rounded-xl text-center p-10 text-muted-foreground text-sm">
              <FilePenLine className="mx-auto mb-4 text-teal-600" />
              Save a draft to start your course list.
            </div>
          )}
          {drafts.map((d) => (
            <Card key={d.id} className="p-5">
              <h3 className="font-semibold break-words">{d.title}</h3>
              <p className="text-sm text-muted-foreground my-2">
                {d.outline.split('\n').filter((line) => line.trim()).length} lessons · Private draft
              </p>
              <button
                className="text-sm font-bold text-teal-700 dark:text-teal-300"
                onClick={() => {
                  setEditing(d);
                  setMessage('');
                  document.querySelector<HTMLInputElement>('main input')?.focus();
                }}
              >
                Edit draft
              </button>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
}

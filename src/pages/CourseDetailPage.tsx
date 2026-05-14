import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../data/courses'
import { VideoCoursePlayer } from '../components/VideoCoursePlayer'
import { TierBadge } from '../components/TierBadge'

export function CourseDetailPage() {
  const { id } = useParams()
  const course = id ? getCourseById(id) : undefined

  if (!course) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600">
        课程不存在。
        <Link to="/courses" className="ml-2 font-semibold text-brand-700 underline">
          返回列表
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <Link to="/courses" className="font-medium text-brand-700 hover:underline">
          视频课程
        </Link>
        <span aria-hidden>/</span>
        <span className="text-slate-800">{course.title}</span>
      </div>

      <header className="text-left">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{course.title}</h1>
          <TierBadge tier={course.fullAccessTier} />
        </div>
        <p className="mt-2 text-sm text-slate-600">{course.description}</p>
        <p className="mt-1 text-xs text-slate-500">讲师：{course.instructor}</p>
      </header>

      <VideoCoursePlayer
        key={course.id}
        title={course.title}
        durationMin={course.durationMin}
        fullAccessTier={course.fullAccessTier}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">课程大纲</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          {course.outline.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}

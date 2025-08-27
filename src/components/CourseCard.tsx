import React from "react";
import { Course } from "../types";
import clsx from "../utils/clsx";

interface Props {
  course: Course;
}

const CourseCard: React.FC<Props> = ({ course }) => {
  return (
    <article
      className="card min-w-[280px] max-w-[320px] snap-start"
      aria-label={`${course.title} — ${course.teacher}`}
    >
      <div className="relative h-40 overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-400 to-brand-600" />
        <img
          src={course.image}
          alt=""
          className="absolute right-0 bottom-0 h-full opacity-30"
          aria-hidden
        />
        <div className="relative p-4 text-white">
          <div className="text-xs opacity-90">{course.block}</div>
          <h3 className="mt-1 text-xl font-semibold">{course.title}</h3>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3">
          <img
            src={course.teacherAvatar}
            alt={course.teacher}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <div className="text-sm font-medium">{course.teacher}</div>
            {course.rating && (
              <div className="text-xs text-amber-600">
                ★ {course.rating.toFixed(1)}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm">
            <div className="text-slate-500">Narxi</div>
            <div className="font-semibold">
              {course.priceUZS.toLocaleString("uz-UZ")} UZS
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-ghost focus-ring">Batafsil</button>
            <button className={clsx("btn-primary focus-ring")}>
              {course.ctaLabel ?? "Sotib olish"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;

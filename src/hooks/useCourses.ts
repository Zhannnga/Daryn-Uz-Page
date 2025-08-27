// src/hooks/useCourses.ts
import { useEffect, useState } from "react";
import { Course as CourseType } from "../types";

const CATEGORY_NAME_MAP: Record<string, string | null> = {
  asosiy: "Asosiy blok",
  majburiy: "Majburiy blok",
  milliy: "Milliy sertifikat",
  til: "Til kurslari",
  it: "IT kurslari",
};

/** Minimal mapper from API course object -> our Course type */
function mapApiCourseToCourse(a: any): CourseType {
  return {
    id: String(a.id),
    title: a.title ?? "No title",
    block: a.category_name ?? a.category?.name ?? "",
    teacher: a.author?.name ?? "",
    rating: a.rating ? Number(a.rating) : undefined,
    priceUZS: a.price ?? 0,
    image: a.poster ?? "",
    teacherAvatar: a.author?.avatar ?? "",
    ctaLabel:
      a.price && Number(a.price) > 0 ? "Sotib olish" : "Roʻyhatdan oʻtish",
  };
}

export function useCourses(tabId: string) {
  const [courses, setCourses] = useState<CourseType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const apiUrl = "https://app.daryn.uz/api/v2/courses?filters=true&page=1";

    async function load() {
      setLoading(true);
      setError(null);

      try {
        // 1) Try remote API first
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        const json = await res.json();
        const items: any[] = Array.isArray(json.data) ? json.data : [];
        const wantedCategory = CATEGORY_NAME_MAP[tabId];

        const filtered = wantedCategory
          ? items.filter((c) => c.category_name === wantedCategory)
          : items;

        const mapped = filtered.map(mapApiCourseToCourse);
        if (!cancelled) setCourses(mapped);
      } catch (err: any) {
        console.warn("Remote fetch failed:", err?.message ?? err);

        // 2) Fallback: try local public/courses.json (you can paste your provided JSON there)
        try {
          const local = await fetch("/courses.json");
          if (!local.ok) throw new Error("Local fallback not found");
          const j2 = await local.json();
          const items2: any[] = Array.isArray(j2.data)
            ? j2.data
            : Array.isArray(j2)
            ? j2
            : [];
          const wantedCategory = CATEGORY_NAME_MAP[tabId];

          const filtered2 = wantedCategory
            ? items2.filter((c) => c.category_name === wantedCategory)
            : items2;

          const mapped2 = filtered2.map(mapApiCourseToCourse);
          if (!cancelled) {
            setCourses(mapped2);
            setError(null);
          }
        } catch (localErr: any) {
          if (!cancelled)
            setError(
              String(err?.message ?? err) +
                " — also failed local fallback: " +
                String(localErr?.message ?? localErr)
            );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [tabId]);

  return { courses, loading, error };
}

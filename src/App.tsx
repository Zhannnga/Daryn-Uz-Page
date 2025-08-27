// src/App.tsx
import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Container from "./components/Container";
import Tabs from "./components/Tabs";
import Carousel from "./components/Carousel";
import CourseCard from "./components/CourseCard";
import TestCard from "./components/TestCard";
import BookCard from "./components/BookCard";
import Footer from "./components/Footer";
import { BOOKS, TABS, TESTS } from "./data";
import { useCourses } from "./hooks/useCourses";

const App: React.FC = () => {
  const [tab, setTab] = React.useState(TABS[0].id);

  const {
    courses,
    loading: coursesLoading,
    error: coursesError,
  } = useCourses(tab);

  return (
    <div>
      <Header />
      <main>
        <Hero />

        {/* Courses */}
        <section id="courses" className="py-8 sm:py-12">
          <Container>
            <h2 id="courses-title" className="text-xl sm:text-2xl font-bold">
              Hozir o‘rganishni <span className="text-brand-700">boshlang</span>
            </h2>
            <div className="mt-4">
              <Tabs items={TABS} value={tab} onChange={setTab} />
            </div>

            <div className="mt-6">
              <h3 id={`panel-${tab}`} className="sr-only">
                {TABS.find((t) => t.id === tab)?.label}
              </h3>
              {coursesLoading ? (
                <div className="p-6 text-slate-500">Yuklanmoqda...</div>
              ) : coursesError ? (
                <div className="p-6 text-red-600">Xato: {coursesError}</div>
              ) : (
                <Carousel labelledBy="courses-title">
                  {courses.length ? (
                    courses.map((c) => <CourseCard key={c.id} course={c} />)
                  ) : (
                    <div className="text-slate-500 p-6">
                      Bu kategoriya uchun ma'lumotlar yo‘q.
                    </div>
                  )}
                </Carousel>
              )}
            </div>
          </Container>
        </section>

        {/* Tests */}
        <section id="tests" className="py-8 sm:py-12 bg-slate-50">
          <Container>
            <h2 className="text-xl sm:text-2xl font-bold">
              Bizning <span className="text-brand-700">sinovlarimiz</span>
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TESTS.map((t) => (
                <TestCard key={t.id} test={t} />
              ))}
            </div>
          </Container>
        </section>

        {/* Books */}
        <section id="books" className="py-8 sm:py-12">
          <Container>
            <h2 className="text-xl sm:text-2xl font-bold">
              Bizning kitoblarimiz
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BOOKS.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;

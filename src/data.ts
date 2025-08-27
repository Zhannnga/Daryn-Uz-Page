import { Book, Course, Test } from "./types";

export const TABS = [
  { id: "asosiy", label: "Asosiy blok" },
  { id: "majburiy", label: "Majburiy blok" },
  { id: "milliy", label: "Milliy sertifikat" },
  { id: "til", label: "Til kurslari" },
  { id: "it", label: "IT kurslari" },
];

export const COURSES: Record<string, Course[]> = {
  asosiy: [
    {
      id: "uzb1",
      title: "Ona tili",
      block: "Asosiy blok",
      teacher: "Doniyor Teshayev",
      rating: 5.0,
      priceUZS: 300000,
      image: "/public/assets/course-uzb.png",
      teacherAvatar: "/public/assets/teacher-1.jpg",
      ctaLabel: "Sotib olish",
    },
    {
      id: "eng1",
      title: "Ingliz tili",
      block: "Asosiy blok",
      teacher: "Gulshoda Ashurova",
      rating: 5.0,
      priceUZS: 300000,
      image: "/public/assets/course-eng.png",
      teacherAvatar: "/public/assets/teacher-2.jpg",
      ctaLabel: "Sotib olish",
    },
    {
      id: "bio1",
      title: "Biologiya",
      block: "Asosiy blok",
      teacher: "Yusufxon Sobirov",
      rating: 5.0,
      priceUZS: 300000,
      image: "/public/assets/course-bio.png",
      teacherAvatar: "/public/assets/teacher-3.jpg",
      ctaLabel: "Sotib olish",
    },
  ],
  majburiy: [],
  milliy: [],
  til: [],
  it: [],
};

export const TESTS: Test[] = [
  {
    id: "t1",
    title: "Level test | General",
    lang: "Ingliz tili",
    chips: ["2 urinshlar", "60 daqiqa"],
    durationMin: 60,
    price: "free",
  },
  {
    id: "t2",
    title: "Level test | General",
    lang: "Ingliz tili",
    chips: ["2 urinshlar", "60 daqiqa"],
    durationMin: 60,
    price: "free",
  },
  {
    id: "t3",
    title: "Level test | General",
    lang: "Ingliz tili",
    chips: ["2 urinshlar", "60 daqiqa"],
    durationMin: 60,
    price: "free",
  },
];

export const BOOKS: Book[] = [
  {
    id: "b1",
    title: "Pre Intermediate Books",
    plan: "OUZS / yiliga",
    image: "/eng_book.jpg",
  },
  {
    id: "b2",
    title: "Elementary Books",
    plan: "OUZS / yiliga",
    image: "/second_book.webp",
  },
];

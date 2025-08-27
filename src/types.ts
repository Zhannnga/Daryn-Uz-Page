export interface Course {
  id: string;
  title: string;
  block: string;
  teacher: string;
  rating?: number;
  priceUZS: number;
  image: string;
  teacherAvatar: string;
  ctaLabel?: string;
}

export interface Test {
  id: string;
  title: string;
  lang: string;
  chips: string[];
  durationMin: number;
  price: "free" | "paid";
}

export interface Book {
  id: string;
  title: string;
  plan: string; // e.g., 'OUZS / yiliga'
  image: string;
}

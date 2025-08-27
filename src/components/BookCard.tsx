import React from "react";
import { Book } from "../types";

const BookCard: React.FC<{ book: Book }> = ({ book }) => {
  return (
    <article className="card overflow-hidden">
      <div className="flex-row">
        <img
          src={book.image}
          alt={book.title}
          className="h-72 w-full object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold">{book.title}</h3>
          <div className="text-sm text-slate-600 mt-1">{book.plan}</div>
          <button className="btn-primary focus-ring mt-4">Obuna bo‘lish</button>
        </div>
      </div>
    </article>
  );
};

export default BookCard;

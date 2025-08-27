import React from "react";
import { Test } from "../types";
import clsx from "../utils/clsx";

const TestCard: React.FC<{ test: Test }> = ({ test }) => {
  return (
    <article className="card p-4">
      <div className="text-xs text-slate-500">{test.lang}</div>
      <h3 className="mt-1 font-semibold">{test.title}</h3>
      <div className="mt-3 flex gap-2">
        {test.chips.map((c) => (
          <span key={c} className="badge">
            {c}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span
          className={clsx(
            "text-sm",
            test.price === "free" && "text-emerald-600"
          )}
        >
          {test.price === "free" ? "Bepul" : "Pullik"}
        </span>
        <div className="flex gap-2">
          <button className="btn-ghost focus-ring">O‘tish</button>
        </div>
      </div>
    </article>
  );
};

export default TestCard;

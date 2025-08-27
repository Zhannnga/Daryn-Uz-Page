import React, { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  className?: string;
}

const Container: React.FC<Props> = ({ className, children }) => {
  return (
    <div
      className={`mx-auto w-full max-w-site px-4 sm:px-6 ${className || ""}`}
    >
      {children}
    </div>
  );
};

export default Container;

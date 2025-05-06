import React from "react";

const sizes = {
  headingmd: "text-[0.63rem] font-semibold",
  headinglg: "text-[0.75rem] font-semibold",
  headingxl: "text-[0.88rem] font-semibold",
  heading2xl: "text-[1.00rem] font-semibold",
  heading5xl: "text-[1.50rem] font-semibold md:text-[1.38rem]",
  heading8xl:
    "text-[2.50rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]",
  heading9xl:
    "text-[3.38rem] font-semibold md:text-[2.88rem] sm:text-[2.50rem]",
};

export type HeadingProps = Partial<{
  className: string;
  as: any;
  size: keyof typeof sizes;
}> &
  React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLSpanElement>,
    HTMLSpanElement
  >;

const Heading: React.FC<React.PropsWithChildren<HeadingProps>> = ({
  children,
  className = "",
  size = "headinglg",
  as,
  ...restProps
}) => {
  const Component = as || "h6";

  return (
    <Component
      className={`text-[#000000] font-sans ${className} ${
        sizes[size as keyof typeof sizes]
      }`}
      {...restProps}
    >
      {children}
    </Component>
  );
};

export { Heading };

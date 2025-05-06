import React from "react";

const sizes = {
  textmd: "text-[0.63rem] font-normal",
  textlg: "text-[0.75rem] font-normal",
  textxl: "text-[0.88rem] font-normal",
  text2xl: "text-[1.00rem] font-normal",
  text5xl: "text-[1.50rem] font-normal md:text-[1.38rem]",
  text7xl: "text-[2.00rem] font-normal md:text-[1.88rem] sm:text-[1.75rem]",
  text8xl: "text-[2.88rem] font-normal md:text-[2.63rem] sm:text-[2.25rem]",
};

export type TextProps = Partial<{
  className: string;
  as: any;
  size: keyof typeof sizes;
}> &
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

const Text: React.FC<React.PropsWithChildren<TextProps>> = ({
  children,
  className = "",
  as,
  size = "textlg",
  ...restProps
}) => {
  const Component = as || "p";

  return (
    <Component
      className={`text-[#262626] font-sans ${className} ${
        sizes[size as keyof typeof sizes]
      }`}
      {...restProps}
    >
      {children}
    </Component>
  );
};

export { Text };

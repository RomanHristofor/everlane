import React from "react";

const shapes = {
  round: "rounded-[12px]",
  square: "rounded-[0px]",
} as const;

const variants = {
  outline: {
    white_A700: "border-[ffffff] border border-solid text-[ffffff]",
    gray_300: "border-[#dddddc] border border-solid text-[#000000]",
  },
  fill: {
    gray_900: "bg-[#262626]",
    gray_300: "bg-[#f5f4f4] text-[#262626]",
    white_A700: "bg-[ffffff] text-[#d0021b]",
  },
} as const;

const sizes = {
  lg: "h-[2.00rem] px-[1.25rem] text-[0.75rem]",
  "4xl": "h-[4.13rem] px-[1.00rem] text-[1.50rem]",
  "3xl": "h-[3.75rem] px-[2.13rem] text-[0.88rem]",
  "2xl": "h-[3.25rem] px-[0.88rem]",
  xl: "h-[2.50rem] px-[2.13rem] text-[0.88rem]",
  md: "h-[1.50rem] px-[0.25rem] text-[0.75rem]",
} as const;

type ButtonProps = Omit<
  React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
  "onClick"
> &
  Partial<{
    className: string;
    leftIcon: React.ReactNode;
    rightIcon: React.ReactNode;
    onClick: () => void;
    shape: keyof typeof shapes;
    variant: keyof typeof variants | null;
    size: keyof typeof sizes;
    color: string;
  }>;

const Button: React.FC<React.PropsWithChildren<ButtonProps>> = ({
  children,
  className = "",
  leftIcon,
  rightIcon,
  shape,
  variant = "fill",
  size = "md",
  color = "",
  ...restProps
}) => {
  return (
    <button
      className={`${className} flex flex-row items-center justify-center text-center cursor-pointer whitespace-nowrap ${
        shape && shapes[shape]
      } ${size && sizes[size]} ${
        variant &&
        variants[variant]?.[color as keyof (typeof variants)[typeof variant]]
      }`}
      {...restProps}
    >
      {!!leftIcon && leftIcon}
      {children}
      {!!rightIcon && rightIcon}
    </button>
  );
};

export { Button };

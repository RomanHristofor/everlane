import React from "react";

const shapes = {
  round: "rounded",
  square: "rounded-[0px]",
} as const;

const variants = {
  fill: {
    gray_800: "bg-[#1f1f1f]",
    white_A700: "bg-[#ffffff] text-[#737373]",
  },
} as const;

const sizes = {
  "2xl": "h-[3.25rem] px-[0.88rem] text-[0.88rem]",
} as const;

type InputProps = Omit<
  React.ComponentPropsWithoutRef<"input">,
  "prefix" | "size"
> &
  Partial<{
    label: string;
    prefix: React.ReactNode;
    suffix: React.ReactNode;
    shape: keyof typeof shapes;
    variant: keyof typeof variants | null;
    size: keyof typeof sizes;
    color: string;
  }>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      name = "",
      placeholder = "",
      type = "text",
      label = "",
      prefix,
      suffix,
      onChange,
      shape,
      variant = "fill",
      size = "2xl",
      color = "",
      ...restProps
    },
    ref
  ) => {
    return (
      <label>
        <label
          className={` ${className} flex items-center justify-center cursor-text text-[#737373] font-sans ${
            shape && shapes[shape]
          } ${
            variant &&
            (variants[variant]?.[
              color as keyof (typeof variants)[typeof variant]
            ] ||
              variants[variant])
          } ${size && sizes[size]}`}
        >
          {!!label && label}
          {!!prefix && prefix}
          <input
            ref={ref}
            type={type}
            name={name}
            placeholder={placeholder}
            onChange={onChange}
            {...restProps}
          />
          {!!suffix && suffix}
        </label>
      </label>
    );
  }
);

export { Input };

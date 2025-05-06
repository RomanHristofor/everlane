import React from "react";

const variants = {
  primary:
    "border-[#000000] border-[0.5px] border-solid checked:border-[#000000] checked:border-[2.5px] checked:border-solid checked:bg-[#ffffff] checked:focus:bg-[#ffffff] checked:focus:border-[#000000] checked:hover:bg-[#ffffff] checked:hover:border-[#000000]",
};

const sizes = {
  xs: "h-[2.00rem] w-[2.00rem] rounded",
};

type CheckboxProps = Omit<
  React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >,
  "size" | "prefix" | "type" | "onChange"
> &
  Partial<{
    className: string;
    name: string;
    label: string;
    id: string;
    onChange: (checked: boolean) => void;
    variant: keyof typeof variants;
    size: keyof typeof sizes;
    onClick: () => void;
  }>;

const CheckBox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className = "",
      name = "",
      label = "",
      id = "checkbox_id",
      onChange,
      variant = "primary",
      size = "xs",
      ...restProps
    },
    ref
  ) => {
    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
      if (onChange) onChange(e.target?.checked);
    };

    return (
      <div
        className={
          className + " flex items-center gap-[0.31rem] cursor-pointer"
        }
      >
        <input
          className={`${(size && sizes[size]) || ""} ${
            (variant && variants[variant]) || ""
          }`}
          ref={ref}
          type="checkbox"
          name={name}
          onChange={handleChange}
          id={id}
          {...restProps}
        />
        {!!label && <label htmlFor={id}>{label}</label>}
      </div>
    );
  }
);

export { CheckBox };

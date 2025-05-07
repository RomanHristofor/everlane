import React from "react";
import Select, { Props } from "react-select";

const shapes = {
  square: "rounded-[0px]",
} as const;

const variants = {
  outline: "border-[#dddddd] border border-solid text-[#737373]",
} as const;

const sizes = {
  "6xl": "h-[3.75rem] px-[1.88rem] text-[0.75rem]",
} as const;

// Define valid combinations of variant and color
type VariantColorMap = {
  [K in keyof typeof variants]: keyof (typeof variants)[K];
};

type selectOptionType = { value: string; label: React.ReactNode };

type SelectProps = Partial<{
  className: string;
  options: selectOptionType[];
  isSearchable: boolean;
  isMulti: boolean;
  onChange: (option: any) => void;
  value: string;
  name?: string;
  placeholder?: string;
  indicator?: React.ReactElement;
  selectOptionLabel: (e: any) => string;
  children: React.ReactNode;
  shape: keyof typeof shapes;
  variant: keyof typeof variants | null;
  size: keyof typeof sizes;
  color: VariantColorMap[keyof VariantColorMap];
}>;

const SelectBox = React.forwardRef<any, SelectProps>(
  (
    {
      children,
      className = "",
      options = [],
      isSearchable = false,
      isMulti = false,
      ...props
    },
    ref
  ) => {
    return (
      <Select
        ref={ref}
        options={options}
        className={`${className} flex ${shapes[props.shape]} ${
          sizes[props.size]
        } ${
          props.variant &&
          variants[props.variant]?.[
            props.color as keyof (typeof variants)[typeof props.variant]
          ]
        }`}
        isSearchable={isSearchable}
        isMulti={isMulti}
        components={{
          IndicatorSeparator: () => null,
          ...(props.indicator && { DropdownIndicator: () => props.indicator }),
        }}
        styles={{
          indicatorsContainer: (provided) => ({
            ...provided,
            padding: "undefined",
            flexShrink: "undefined",
            width: "max-content",
            "&& > div": { padding: 0 },
          }),
          container: (provided) => ({
            ...provided,
            zIndex: 0,
            alignItems: "center",
          }),
          control: (provided) => ({
            ...provided,
            backgroundColor: "transparent",
            border: "1px solid #dddddd !important",
            boxShadow: "none !important",
            minHeight: "auto",
            width: "100%",
            flexWrap: "undefined",
            "&:hover": {
              border: "1px solid #dddddd !important",
            },
          }),
          input: (provided) => ({
            ...provided,
            color: "inherit",
          }),
          option: (provided, state) => ({
            ...provided,
            display: "flex",
            minWidth: "max-content",
            width: "100%",
            backgroundColor: state.isSelected ? "#ffffff" : "transparent",
            color: state.isSelected ? "#262626" : "inherit",
            "&:hover": {
              backgroundColor: "#ffffff",
              color: "#262626",
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            display: "flex",
            marginLeft: "undefined",
            marginRight: "undefined",
          }),
          valueContainer: (provided) => ({
            ...provided,
            padding: 0,
            display: "flex",
            flexWrap: "undefined",
          }),
          placeholder: (provided) => ({
            ...provided,
            margin: 0,
          }),
          menuPortal: (base) => ({ ...base, zIndex: 999999 }),
          menu: (base) => ({
            ...base,
            minWidth: "max-content",
            width: "max-content",
          }),
        }}
        menuPortalTarget={document.body}
        closeMenuOnScroll={(event: any) =>
          event.target.id === "scrollContainer"
        }
        {...props}
      >
        {children}
      </Select>
    );
  }
);

export { SelectBox };

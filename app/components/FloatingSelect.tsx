import clsx from "clsx";
import React from "react";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectBaseProps {
  id?: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export function SelectBase({
  id = "select-base",
  label,
  value,
  options,
  onChange,
  disabled,
  error,
  className,
}: SelectBaseProps) {
  const isFilled = Boolean(value);

  return (
    <div className="relative w-full">
      <select
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={clsx(
          `
          w-full
          h-12
          rounded-xl
          border
          px-4
          pt-6
                   text-wrap

          appearance-none
          focus:outline-none
          focus:ring-0
          className="
  text-white
  bg-[#374151]
"
        `,
          error
            ? "border-red-400 focus:border-red-500"
            : "border-white focus:border-amber-200",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        {/* Placeholder option */}
        <option value="" disabled hidden />

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Floating Label */}
      <label
        htmlFor={id}
        className={clsx(
          `
          pointer-events-none
          absolute
          left-4
          transition-all
          duration-200
        `,
          isFilled
            ? "top-2 text-xs text-amber-200"
            : "top-1/2 -translate-y-1/2 text-sm text-gray-400",
          error && "text-red-500"
        )}
      >
        {label}
      </label>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

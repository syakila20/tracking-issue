import clsx from "clsx";
import React from "react";
interface InputBaseProps {
  id?: string;
  label: string;
  value: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export function InputBase({
  id = "input-base",
  label,
  value,
  onChange,
  disabled,
  error,
  className,
}: InputBaseProps) {
  return (
    <div className="relative w-full">
      <input
        id={id}
        type="text"
        value={value}
        onChange={onChange}
        placeholder=" "
        disabled={disabled}
        className={clsx(
          `
        peer
          w-full
          h-12
          rounded-xl
          border
          border-zinc-300
          bg-transparent
          px-4
          pt-6
          text-wrap
          focus:outline-none
          focus:ring-0
          focus:border-amber-200
        `,
          error
            ? "border-red-400 focus:border-red-500"
            : "border-amber-200 focus:border-amber-200",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      />

      <label
        htmlFor={id}
        className={clsx(
          `
         absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-gray-400
          text-sm
          transition-all
          duration-200
          pointer-events-none

          peer-placeholder-shown:top-1/2
          peer-placeholder-shown:text-sm

          peer-focus:top-3
          peer-focus:text-xs
          peer-focus:text-amber-200

          peer-[:not(:placeholder-shown)]:top-3
          peer-[:not(:placeholder-shown)]:text-xs
        `,
          error ? "text-red-500" : "text-amber-200"
        )}
      >
        {label}
      </label>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

"use client";
import { Label, Select } from "flowbite-react";

type Option = {
  label: string;
  value: string;
};

type SelectComponentProps = {
  id: string;
  label?: string;
  placeholder?: string;
  options: Option[];
  value?: string;
  defaultValue?: string;
  required?: boolean;
  disabled?: boolean;
  onChange?: (value: string) => void;
};

export function SelectComponent({
  id,
  label,
  placeholder = "Pilih opsi",
  options,
  value,
  defaultValue = "",
  required = false,
  disabled = false,
  onChange,
}: SelectComponentProps) {
  return (
    <div className="w-full">
      {label && (
        <div className="mb-2 block">
          <Label htmlFor={id}>{label}</Label>
        </div>
      )}

      <Select
        id={id}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        required={required}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {/* Placeholder */}
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {/* Options */}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}

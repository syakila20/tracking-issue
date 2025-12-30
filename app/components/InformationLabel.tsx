import React from "react";

interface IInformationLabel {
  label: string;
  value: string;
}

export const InformationLabel: React.FC<IInformationLabel> = (props) => {
  return (
    <div className="flex flex-col items-start justify-center rounded-2xl bg-clip-border shadow-3xl shadow-shadow-500 dark:shadow-none">
      <p className="text-sm text-gray-600">{props?.label}</p>
      <p className="text-base font-medium text-navy-700 dark:text-white">
        {props?.value}
      </p>
    </div>
  );
};

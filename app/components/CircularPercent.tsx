import React from "react";

interface ICircularPercent {
  percentage: number;
}

export const CircularPercent: React.FC<ICircularPercent> = (props) => {
  const returnColor = (number: number) => {
    if (number <= 30) return "#7f1d1d";
    if (number >= 31 && number <= 50) return "#2563eb";
    if (number >= 51) return "#86efac";
  };
  return (
    <div
      className="relative w-10 h-10 rounded-full"
      style={{
        background: `conic-gradient(${returnColor(props?.percentage)} ${
          props?.percentage
        }%, #e5e7eb 0)`,
      }}
    >
      <div className="absolute inset-0.5 bg-[#1d2125] rounded-full flex items-center justify-center">
        <span className="text-xs font-medium text-white">
          {props?.percentage}%
        </span>
      </div>
    </div>
  );
};

import SvgTaskList from "@/app/icon/task-list";
import { Badge } from "flowbite-react";
import React from "react";

interface ICardInformation {
  title: string;
}

export const CardInformation: React.FC<ICardInformation> = (props) => {
  const categories = [
    {
      label: "In Progress",
      total: 200,
      done: 120,
      color: "#a2f4fd",
    },
    {
      label: "Open",
      total: 200,
      done: 120,
      color: "#374151",
    },
    {
      label: "Done",
      total: 200,
      done: 20,
      color: "#bcf0da",
    },
    {
      label: "Rejected",
      total: 200,
      done: 60,
      color: "#fbd5d5",
    },
  ];

  return (
    <div className="bg-zinc-800 block w-full p-4 rounded-xl shadow-xs">
      <h5 className="flex capitalize flex-row gap-3 items-center mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
        <SvgTaskList className="text-amber-200" />
        {props?.title}
      </h5>

      <div className="">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-medium text-emerald-300">Approved</span>
            <span className="font-medium text-emerald-300">12/120</span>
          </div>
          <div className="w-full bg-emerald-300 rounded-full h-2">
            <div
              className="bg-emerald-300 rounded-full h-2"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      </div>
      <div className="w-full mt-4 space-y-4">
        <div className="text-sm font-semibold text-gray-200">Task Overview</div>

        <div className="flex flex-col md:flex-row gap-4">
          {categories.map((item, index) => {
            const percent = Math.round((item.done / item.total) * 100);

            return (
              <div key={index} className="flex-1 space-y-2">
                {/* Label */}
                <div className="flex justify-between text-xs text-gray-100">
                  <span>{item.label}</span>
                  <span>{percent}%</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-4 rounded-md bg-gray-200 overflow-hidden">
                  <div
                    className="h-full rounded-md transition-all duration-500 ease-out"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

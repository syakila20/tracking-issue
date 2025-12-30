import React from "react";
import Image from "next/image";
import SvgUserTag from "@/app/icon/user-tag";
import { CircularPercent } from "../CircularPercent";
import Link from "next/link";
import SvgTaskList from "@/app/icon/task-list";

interface ICardProject {
  title: string;
  createdAt: string;
  createdBy: string;
  progress: number;
}

export const CardProject: React.FunctionComponent<ICardProject> = (props) => {
  return (
    <div className="flex items-center">
      <Link
        href={`/project/${props?.title?.toLocaleLowerCase()}`}
        className="relative bg-zinc-800 cursor-pointer py-2 px-6 rounded-xl w-64 my-4 shadow-xl"
      >
        <div className="flex flex-col">
          <div className="flex gap-2 content-baseline items-center">
            <div className="border-b border-amber-300 flex-1 relative w-20 h-20 rounded-full">
              <Image
                src={`https://robohash.org/${props?.title}`}
                alt="robot"
                fill
                className="object-cover rounded-full"
              />
            </div>
            <div className="flex flex-col ">
              <p className="text-xl font-semibold my-2">{props?.title}</p>
              <div className="flex space-x-2 text-gray-400 text-sm">
                <SvgUserTag />
                <p>{props?.createdBy}</p>
              </div>
              <div className="flex space-x-2 text-gray-400 text-sm my-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p>{props?.createdAt}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <div className="my-2">
              <p className="font-semibold text-base mb-2">Team Member</p>
              <div className="flex space-x-2">
                <div className="flex flex-wrap gap-2">
                  <div className="flex -space-x-4 rtl:space-x-reverse">
                    {["man", "panda", "cat"]?.map((x, idx) => {
                      return (
                        <Image
                          className="w-8 h-8 rounded-base border-2 border-white rounded-full"
                          key={idx}
                          width={30}
                          height={30}
                          alt="find-bug"
                          src={`/${x}.png`}
                        />
                      );
                    })}
                    <span className="cursor-pointer flex items-center justify-center w-8 h-8 rounded-base border-white text-xs font-medium text-white bg-amber-500 border-2 border-buffer rounded-full">
                      +99
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-2">
              <p className="font-semibold text-base mb-1">Progress</p>
              <CircularPercent percentage={60} />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

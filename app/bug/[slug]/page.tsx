"use client";

import CustomeAccordion, {
  AccordionItemData,
} from "@/app/components/Accordion/Accordion";
import ButtonGroup from "@/app/components/Button/Group";
import { InformationLabel } from "@/app/components/InformationLabel";
import { PageHeader } from "@/app/components/PageHeader";

import { CustomFlowbiteTheme } from "flowbite-react/types";
import { useState } from "react";
const DetailBugPage = () => {
  const accordionData: AccordionItemData[] = [
    {
      title: "Details",
      content: (
        <div className="flex flex-wrap gap-28 w-full px-2 h-auto">
          <InformationLabel label="Project" value="Marketing" />
          <InformationLabel label="Status" value="Open" />
          <InformationLabel label="Category" value="Bug" />
          <InformationLabel label="Priority" value="Critical" />
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title=""
        breadcrumb={[
          { label: "Bug Issues", href: "/bug" },
          { label: "Detail Bug Issues" },
        ]}
      />
      <div className="flex flex-col-reverse lg:flex-row gap-4">
        <div className="flex-5">
          <div className="relative">
            <div className="max-w-4xl">
              <div className="mt-3 rounded-b lg:rounded-b-none lg:rounded-r flex flex-col justify-between leading-normal">
                <div className="">
                  <span className="text-amber-200 font-bold text-4xl">
                    Portrait Photography In Early Days
                  </span>
                  <div className="py-5 text-sm font-regular text-amber-300 flex">
                    <ButtonGroup buttonClassName="bg-neutral-800 boder border-neutral-800">
                      <button color="default" className="border-neutral-800 ">
                        Comment
                      </button>
                      <button color="default">Start Progress</button>
                    </ButtonGroup>
                  </div>
                  <div className="w-full -mt-4">
                    <CustomeAccordion
                      items={accordionData}
                      iconPosition="left"
                      buttonClassName="px-0"
                      contentClassName="px-1"
                      defaultOpenIndexes={[0]}
                    />
                  </div>
                  <hr />

                  <p className="text-base leading-8 my-5">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the standard
                    dummy text ever since the 1500s, when an unknown printer
                    took a galley of type and scrambled it to make a type
                    specimen book. It has survived not only five centuries, but
                    also the leap into electronic typesetting, remaining
                    essentially unchanged. It was popularised in the 1960s with
                    the release of Letraset sheets containing Lorem Ipsum
                    passages, and more recently with desktop publishing software
                    like Aldus PageMaker including versions of Lorem Ipsum.
                  </p>
                  <h3 className="text-2xl font-bold my-5">
                    #1. What is Lorem Ipsum?
                  </h3>
                  <p className="text-base leading-8 my-5">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the standard
                    dummy text ever since the 1500s, when an unknown printer
                    took a galley of type and scrambled it to make a type
                    specimen book. It has survived not only five centuries, but
                    also the leap into electronic typesetting, remaining
                    essentially unchanged. It was popularised in the 1960s with
                    the release of Letraset sheets containing Lorem Ipsum
                    passages, and more recently with desktop publishing software
                    like Aldus PageMaker including versions of Lorem Ipsum.
                  </p>
                  <blockquote className="text-md italic leading-8 my-5 p-5 text-indigo-600 font-semibold">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the standard
                    dummy text ever since the 1500s
                  </blockquote>
                  <p className="text-base leading-8 my-5">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the standard
                    dummy text ever since the 1500s, when an unknown printer
                    took a galley of type and scrambled it to make a type
                    specimen book. It has survived not only five centuries, but
                    also the leap into electronic typesetting, remaining
                    essentially unchanged. It was popularised in the 1960s with
                    the release of Letraset sheets containing Lorem Ipsum
                    passages, and more recently with desktop publishing software
                    like Aldus PageMaker including versions of Lorem Ipsum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-64 flex-1">
          <div className="rounded-lg ">
            <h2 className="text-xl font-semibold text-white mb-4">People</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-500">Reporter</h3>
                <div className="flex items-center space-x-3">
                  <img
                    src="https://i.pravatar.cc/50?img=1"
                    alt="Reporter"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-amber-200">John Doe</p>
                    <p className="text-sm text-amber-300">UI/UX Designer</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-500">PIC</h3>
                <div className="flex items-center space-x-3">
                  <img
                    src="https://i.pravatar.cc/50?img=2"
                    alt="PIC"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-amber-200">Jane Smith</p>
                    <p className="text-sm text-amber-300">Software Engineer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailBugPage;

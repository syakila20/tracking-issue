/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Editor, isActive } from "@tiptap/react";
import SvgTextCenter from "@/app/icon/text-center";
import ButtonGroup from "../Button/Group";
import SvgTextRight from "@/app/icon/text-right";
import SvgTextLeft from "@/app/icon/text-left";
import clsx from "clsx";
import SvgTextJustify from "@/app/icon/text-justify";
import SvgHeaderOne from "@/app/icon/h1";
import SvgHeaderTwo from "@/app/icon/h2";
import SvgHeaderThree from "@/app/icon/h3";
import SvgStrikeStroke from "@/app/icon/strightStroke";
import SvgBold from "@/app/icon/bold";
import SvgUnderline from "@/app/icon/uderline";
import SvgBlockCode from "@/app/icon/block-code";
import { chunkButtons } from "@/library/chunkButton";
import SvgEraser from "@/app/icon/eraser";
import SvgUlLi from "@/app/icon/number-li";
import SvgNumberList from "@/app/icon/number-li";
import SvgOrderList from "@/app/icon/order-li";
import { useMediaQuery } from "@/library/useMediaQuery";

export const MenuBar = ({ editor }: { editor: Editor | null }) => {
  if (!editor) {
    return null;
  }
  const isMobile = useMediaQuery("(max-width: 640px)");

  // ✅ desktop 5, hp 5 (sesuai request)
  const BUTTONS_PER_GROUP = isMobile ? 6 : 8;

  const optionMenu = [
    {
      onClick: () => editor.chain().focus().setTextAlign("left").run(),
      isActive: editor.isActive("textAlign", { textAlign: "left" }),
      icon: <SvgTextLeft />,
    },
    {
      onClick: () => editor.chain().focus().setTextAlign("center").run(),
      isActive: "",
      icon: <SvgTextCenter />,
    },
    {
      onClick: () => editor.chain().focus().setTextAlign("right").run(),
      isActive: editor.isActive("textAlign", { textAlign: "right" }),
      icon: <SvgTextRight height="14px" />,
    },
    {
      onClick: () => editor.chain().focus().setTextAlign("justify").run(),
      isActive: editor.isActive("textAlign", { textAlign: "justify" }),
      icon: <SvgTextJustify />,
    },
    {
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
      isActive: editor.isActive("heading", { level: 1 }),
      icon: <SvgHeaderOne />,
    },
    {
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      isActive: editor.isActive("heading", { level: 2 }),
      icon: <SvgHeaderTwo />,
    },
    {
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: editor.isActive("heading", { level: 3 }),
      icon: <SvgHeaderThree />,
    },
    {
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: editor.isActive("heading", { level: 3 }),
      icon: <SvgUnderline />,
    },
    {
      onClick: () => editor.chain().focus().toggleBold().run(),
      isActive: editor.isActive("bold") ? "is-active" : "",
      icon: <SvgBold />,
    },
    {
      onClick: () => editor.chain().focus().toggleStrike().run(),
      isActive: editor.isActive("strike") ? "is-active" : "",
      icon: <SvgStrikeStroke />,
    },
    {
      onClick: () => editor.chain().focus().toggleCodeBlock().run(),
      isActive: editor.isActive("blockquote") ? "is-active" : "",
      icon: <SvgBlockCode />,
    },
    {
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
      isActive: editor.isActive("bulletList") ? "is-active" : "",
      icon: <SvgNumberList />,
    },
    {
      onClick: () => editor.chain().focus().toggleBulletList().run(),
      isActive: editor.isActive("orderedList") ? "is-active" : "",
      icon: <SvgOrderList />,
    },
    {
      onClick: () => editor.chain().focus().clearNodes().run(),
      isActive: editor.isActive("blockquote") ? "is-active" : "",
      icon: <span>Clear Nodes</span>,
    },
  ];
  const groupedMenu = chunkButtons(optionMenu, BUTTONS_PER_GROUP);

  return (
    <div className="space-y-2">
      {groupedMenu.map((group, idx) => (
        <ButtonGroup
          key={idx}
          className="w-full flex flex-wrap"
          buttonClassName="text-white active:bg-blue-700"
        >
          {group.map((btn: any, index: number) => (
            <button
              key={index}
              onClick={btn?.onClick}
              className={clsx("px-4 py-2", btn.isActive && "bg-blue-500")}
            >
              {btn?.icon}
            </button>
          ))}
        </ButtonGroup>
      ))}
    </div>
  );
};

"use client";

import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { MenuBar } from "./menu-bar";
import Heading from "@tiptap/extension-heading";
import { Placeholder } from "@tiptap/extensions";
import { Label } from "flowbite-react";
interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  label: string;
}

const RichTextEditor = ({ content, onChange, label }: RichTextEditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Heading.configure({
        levels: [1, 2, 3],
      }),
      Placeholder.configure({
        placeholder: "Tuliskan disini",
      }),
    ],
    content: ``,

    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "border rounded-md py-2 px-3 w-full h-6/12",
      },
    },
  });

  return (
    <div className="flex flex-col gap-2.5">
      <Label htmlFor={label} className="font-bold mb-">
        {label}
      </Label>
      <MenuBar editor={editor as Editor} />
      <div className="w-full">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default RichTextEditor;

import { HR, Label, Radio, Select, TextInput } from "flowbite-react";

import { useState } from "react";
import { InputBase } from "../../FloatingInput";
import { SelectBase } from "../../FloatingSelect";
import { MappingLoVBy } from "@/library/statusConfig";
import RichTextEditor from "../../wysiwyg/editor";
import { FileInputImage } from "../../FileInput";

import { Datepicker } from "flowbite-react";

const FormInputIssue = () => {
  const [judul, setJudul] = useState("");
  const [typeOfSave, setTypeOfSave] = useState("");
  const [post, setPost] = useState("");

  const onChange = (content: string) => {
    setPost(content);
    console.log(content);
  };
  return (
    // <div className="flex flex-col">
    //
    //
    //
    //   </div>
    //   <FileInputImage />
    // </div>
    <div>
      <div className="flex w-full gap-3  pb-3">
        <div className="gap-3 flex flex-row">
          <div className="flex items-center gap-2">
            <Radio
              id="united-state"
              name="countries"
              value="Satuan"
              defaultChecked
              onChange={(e) => setTypeOfSave(e.target.value)}
            />
            <Label htmlFor="united-state">Satuan</Label>
          </div>
          <div className="flex items-center gap-2">
            <Radio
              id="united-state"
              name="countries"
              value="Bulk"
              onChange={(e) => setTypeOfSave(e.target.value)}
            />
            <Label htmlFor="united-state">Upload</Label>
          </div>
        </div>
      </div>
      <hr className="border-dashed border-white my-2" />
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 pr-3">
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="visitors"
                className="block mb-2.5 text-sm font-bold text-heading"
              >
                Title
              </label>
              <input
                type="text"
                id="visitors"
                className="rounded-md bg-neutral-secondary-medium border border-default-medium text-heading text-base rounded-base focus:ring-brand focus:border-brand block w-full px-2.5 py-2 shadow-xs placeholder:text-body"
                placeholder=""
                required
              />
            </div>
            <div className="w-full ">
              <RichTextEditor
                content={post}
                onChange={onChange}
                label="Description"
              />
            </div>
          </div>
        </div>
        <div className="flex-1 flex-col">
          <div className="max-w-md flex-col">
            <div className="flex flex-col gap-2.5 ">
              <Label htmlFor="countries" className="font-bold">
                Due Date
              </Label>
              <Datepicker language="id" className="border rounded-md" />
            </div>
            <div className="mb-2 flex flex-col gap-2.5 mt-4">
              <Label htmlFor="countries" className="font-bold">
                Priority
              </Label>
              <div className="flex flex-row gap-5 items-center">
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="countries"
                    value="High"
                    defaultChecked
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">High</Label>
                </div>
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="countries"
                    value="Medium"
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">Medium</Label>
                </div>
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="countries"
                    value="Low"
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">Low</Label>
                </div>
              </div>
            </div>

            <div className="mb-2 flex flex-col gap-2.5 pt-3">
              <Label htmlFor="countries" className="font-bold">
                Status
              </Label>
              <div className="flex flex-row gap-5 items-center">
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="status"
                    value="Open"
                    defaultChecked
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">Open</Label>
                </div>
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="status"
                    value="In Progress"
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">In Progress</Label>
                </div>
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="status"
                    value="Done"
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">Done</Label>
                </div>
                <div className="flex gap-2">
                  <Radio
                    id="united-state"
                    name="status"
                    value="Approved"
                    onChange={(e) => setTypeOfSave(e.target.value)}
                  />
                  <Label htmlFor="united-state">Approved</Label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormInputIssue;

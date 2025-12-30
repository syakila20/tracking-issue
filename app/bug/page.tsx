/* eslint-disable react/no-children-prop */
"use client";
import React, { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { SelectComponent } from "../components/Select";
import ReusableTable from "../components/Table";
import { Button } from "flowbite-react";
import Link from "next/link";
import { IssueStatus, IssuePriority } from "@/library/statusConfig";
import Badge from "../components/Badge";
import { createBadgeVariant } from "@/library/badge.factory";
import ComponentModal from "../components/Modal";
import FormInputIssue from "../components/FormInput/Issue/Issue";

interface IData {
  id: number;
  title: string;
  reporter: string;
  pic: string;
  status: React.ReactNode;
  priority: React.ReactNode;
  createdDate: string;
}

const BugPage = () => {
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);

  const columns = [
    { key: "title", label: "Judul" },
    { key: "reporter", label: "Reporter" },
    { key: "pic", label: "PIC" },
    { key: "status", label: "Status" },
    { key: "priority", label: "Priority" },
    { key: "createdDate", label: "Tgl Posting" },
  ];

  const data: IData[] = [
    {
      id: 1,
      title: "Gagal Input obat",
      reporter: "Melani",
      pic: "-",
      status: (
        <Badge variant={createBadgeVariant("status", IssueStatus.OPEN)} />
      ),
      priority: (
        <Badge
          variant={createBadgeVariant("priority", IssuePriority.CRITICAL)}
        />
      ),
      createdDate: "tes",
    },
  ];

  const toggleModal = () => setOpen((prevState) => !prevState);
  return (
    <>
      <PageHeader
        title="List Data"
        breadcrumb={[{ label: "Bug Issues", href: "/" }]}
        children={
          <div className="min-w-48 flex flex-row justify-end">
            <div className="flex gap-3">
              <Button
                className="cursor-pointer"
                outline
                color="green"
                onClick={() => setOpen(true)}
              >
                Tambah
              </Button>
              <Button
                className="cursor-pointer"
                outline
                color="blue"
                onClick={() => setOpen(true)}
              >
                Tambah
              </Button>
            </div>
          </div>
        }
      />

      <ComponentModal
        show={open}
        setShow={toggleModal}
        title="Tambah Data"
        onCancel={toggleModal}
        onOK={() => {}}
      >
        <FormInputIssue />
      </ComponentModal>

      <ReusableTable
        columns={columns}
        data={data as []}
        action={(row) => (
          <Link href={`/bug/${row?.id}`} className="text-amber-200">
            View
          </Link>
        )}
      />
    </>
  );
};

export default BugPage;

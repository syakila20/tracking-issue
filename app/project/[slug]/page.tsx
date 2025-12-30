"use client";
import { getLastPathname } from "@/library/getLastPathname";
import { PageHeader } from "../../components/PageHeader";
import { Button } from "flowbite-react";
import { useState } from "react";
import ComponentModal from "@/app/components/Modal";
import FormInputIssue from "@/app/components/FormInput/Issue/Issue";
import ReusableTable from "@/app/components/Table";
import Link from "next/link";
import Badge from "@/app/components/Badge";
import { createBadgeVariant } from "@/library/badge.factory";
import { IssuePriority, IssueStatus } from "@/library/statusConfig";
import { CardInformation } from "@/app/components/Card/Card";

interface IData {
  id: number;
  title: string;
  reporter: string;
  pic: string;
  status: React.ReactNode;
  priority: React.ReactNode;
  createdDate: string;
}
const ProjectDetailPage = () => {
  const nameOfPath = getLastPathname();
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
    {
      id: 1,
      title: "Gagal Input obat",
      reporter: "Melani",
      pic: "-",
      status: (
        <Badge
          variant={createBadgeVariant("status", IssueStatus.IN_PROGRESS)}
        />
      ),
      priority: (
        <Badge
          variant={createBadgeVariant("priority", IssuePriority.CRITICAL)}
        />
      ),
      createdDate: "tes",
    },
    {
      id: 1,
      title: "Gagal Input obat",
      reporter: "Melani",
      pic: "-",
      status: (
        <Badge variant={createBadgeVariant("status", IssueStatus.DONE)} />
      ),
      priority: (
        <Badge
          variant={createBadgeVariant("priority", IssuePriority.CRITICAL)}
        />
      ),
      createdDate: "tes",
    },
    {
      id: 1,
      title: "Gagal Input obat",
      reporter: "Melani",
      pic: "-",
      status: (
        <Badge variant={createBadgeVariant("status", IssueStatus.REJECTED)} />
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
        title={`List Data`}
        breadcrumb={[
          { label: "Project", href: "/project" },
          { label: `Detail Project ${nameOfPath?.lastOfPath}`, href: "/" },
        ]}
        informationCard={
          <div className="flex flex-col lg:flex-row gap-3">
            <CardInformation title={"BUG"} />
            <CardInformation title="CUSTOM REQUEST" />
          </div>
        }
      >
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
          </div>
        </div>
      </PageHeader>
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

export default ProjectDetailPage;

import { Breadcrumb, BreadcrumbItem } from "flowbite-react";

type PageHeaderProps = {
  title: string;
  breadcrumb: {
    label: string;
    href?: string;
  }[];
  children?: React.ReactNode;
  informationCard?: React.ReactNode;
};

export function PageHeader({
  title,
  breadcrumb,
  children,
  informationCard,
}: PageHeaderProps) {
  return (
    <div className="mb-6 space-y-2">
      {/* Breadcrumb */}
      <Breadcrumb aria-label="Breadcrumb">
        {breadcrumb.map((item, index) => (
          <BreadcrumbItem key={index} href={item.href}>
            {item.label}
          </BreadcrumbItem>
        ))}
      </Breadcrumb>
      {informationCard}
      <div className="flex flex-row items-center">
        <div className="basis-1/3">
          <h1 className="text-2xl font-semibold text-wh">{title}</h1>
        </div>
        <div className="basis-2/3 flex justify-end-safe">
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}

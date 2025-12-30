import {
  Table,
  TableHead,
  TableHeadCell,
  TableBody,
  TableRow,
  TableCell,
} from "flowbite-react";
import { ReactNode } from "react";
type CellValue = ReactNode;
interface Column {
  key: string;
  label: string;
}

interface ReusableTableProps {
  columns: Column[];
  data: Record<string, CellValue>[];
  action?: (row: Record<string, CellValue>) => ReactNode;
}

export default function ReusableTable({
  columns,
  data,
  action,
}: ReusableTableProps) {
  return (
    <div className="overflow-x-auto">
      <Table striped>
        <TableHead>
          {columns.map((col) => (
            <TableHeadCell key={col.key}>{col.label}</TableHeadCell>
          ))}
          {action && (
            <TableHeadCell>
              <span className="sr-only">Action</span>
            </TableHeadCell>
          )}
        </TableHead>
        <TableBody className="divide-y">
          {data.map((row, index) => (
            <TableRow
              key={index}
              className="bg-white dark:border-gray-700 dark:bg-gray-800"
            >
              {columns.map((col) => (
                <TableCell
                  key={col.key}
                  className="whitespace-nowrap font-medium text-gray-900 dark:text-white"
                >
                  {row[col.key]}
                </TableCell>
              ))}
              {action && <TableCell>{action(row)}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

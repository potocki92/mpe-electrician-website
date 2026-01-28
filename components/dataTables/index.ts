import { DataTableRoot } from "./DataTableRoot";
import { DataTableTable } from "./DataTableTable";
import { DataTableBody } from "./DataTableBody";
import { DataTableController } from "./DataTableController";
import { TableHead } from "./TableHeader";

export const DataTable = Object.assign(DataTableRoot, {
  Table: DataTableTable,
  Head: TableHead,
  Body: DataTableBody,
  Rows: DataTableController,
});
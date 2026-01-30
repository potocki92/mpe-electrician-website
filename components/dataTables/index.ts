
import { TableHead } from "./TableHeader";
import { TableData } from "./TableData";
import { TableDataRoot } from "./TableDataRoot";
import { TableDataBody } from "./TableDataBody";
import { TableDataController } from "./TableDataController";

export const DataTable = Object.assign(TableDataRoot, {
  Table: TableData,
  Head: TableHead,
  Body: TableDataBody,
  Rows: TableDataController,
});
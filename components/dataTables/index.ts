
import { TableData } from "./TableData";
import { TableDataBody } from "./TableDataBody";
import { TableDataController } from "./TableDataController";
import { TableDataRoot } from "./TableDataRoot";
import { TableHead } from "./TableHeader";

export const DataTable = Object.assign(TableDataRoot, {
  Table: TableData,
  Head: TableHead,
  Body: TableDataBody,
  Rows: TableDataController,
});
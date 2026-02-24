
import { TableData } from "./table-data";
import { TableDataBody } from "./table-data-body";
import { TableDataController } from "./table-data-controller";
import { TableDataRoot } from "./table-data-root";
import { TableHead } from "./table-header";

export const DataTable = Object.assign(TableDataRoot, {
  Table: TableData,
  Head: TableHead,
  Body: TableDataBody,
  Rows: TableDataController,
});
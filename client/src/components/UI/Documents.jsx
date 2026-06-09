import { DataGrid } from "@mui/x-data-grid";
import DashboardLayout from "./DashboardLayout";

const rows = [
  {
    id: 1,
    title: "Quality Manual",
    author: "Admin",
    version: 3
  }
];

const columns = [
  {
    field: "title",
    headerName: "Title",
    flex: 1
  },
  {
    field: "author",
    headerName: "Author",
    flex: 1
  },
  {
    field: "version",
    headerName: "Version"
  }
];

export default function Documents() {
  return (
    <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            />
    
  );
}
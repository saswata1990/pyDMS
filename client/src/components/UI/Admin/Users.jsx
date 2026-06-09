import {
  Button,
  Typography,
  Stack
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

export default function Users() {

  const columns = [
    {
      field: "name",
      headerName: "Name",
      flex: 1
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1
    },
    {
      field: "role",
      headerName: "Role"
    }
  ];

  return (
    <>
      <Stack
        direction="row"
        justifyContent="space-between"
        mb={2}
      >
        <Typography variant="h5">
          Users
        </Typography>

        <Button variant="contained">
          Add User
        </Button>
      </Stack>

      <DataGrid
        autoHeight
        columns={columns}
        rows={[]}
      />
    </>
  );
}
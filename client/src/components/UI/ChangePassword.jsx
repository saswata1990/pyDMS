import {
  Card,
  CardContent,
  Stack,
  TextField,
  Button
} from "@mui/material";

export default function ChangePassword() {

  return (
    <Card>

      <CardContent>

        <Stack spacing={3}>

          <TextField
            label="Current Password"
            type="password"
          />

          <TextField
            label="New Password"
            type="password"
          />

          <TextField
            label="Confirm Password"
            type="password"
          />

          <Button
            variant="contained"
          >
            Change Password
          </Button>

        </Stack>

      </CardContent>

    </Card>
  );
}
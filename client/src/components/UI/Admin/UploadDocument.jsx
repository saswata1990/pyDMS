import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack
} from "@mui/material";

export default function UploadDocument() {

  return (
    <Card>

      <CardContent>

        <Typography
          variant="h5"
          gutterBottom
        >
          Upload Document
        </Typography>

        <Stack spacing={3}>

          <TextField
            label="Document Title"
          />

          <TextField
            label="Author"
          />

          <Button
            variant="outlined"
            component="label"
          >
            Select PDF

            <input
              hidden
              type="file"
              accept=".pdf"
            />
          </Button>

          <Button
            variant="contained"
          >
            Upload
          </Button>

        </Stack>

      </CardContent>

    </Card>
  );
}
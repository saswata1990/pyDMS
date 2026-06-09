import React from 'react'
import {
  Grid,
  Paper,
  Typography
} from "@mui/material";

function Dashboard() {
  return (
    <Grid container spacing={3}>

      <Grid size={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5">
            120
          </Typography>

          <Typography>
            Documents
          </Typography>
        </Paper>
      </Grid>

      <Grid size={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5">
            15
          </Typography>

          <Typography>
            Users
          </Typography>
        </Paper>
      </Grid>

      <Grid size={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5">
            35
          </Typography>

          <Typography>
            Versions
          </Typography>
        </Paper>
      </Grid>

    </Grid>
  )
}

export default Dashboard
import {
  Box,
  Grid,
  Toolbar
} from "@mui/material";

// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
import SideBar from "./SideBar";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  return (
    <Grid container columns={2} columnSpacing={3}>
        <Grid size={4}>
            <SideBar />
        </Grid>
        <Grid size={8}>
            <Toolbar />
            {children}
        </Grid>
    </Grid>
    // <Box sx={{ display: "flex" }}>
    //   <Navbar />
    //   <Box component='aside'>
        
    //   </Box>

    //   <Box
    //     component="main"
    //     sx={{
    //       flexGrow: 1,
    //       p: 3
    //     }}
    //   >
    //     <Toolbar />
    //     {children}
    //   </Box>
    // </Box>
  );
}
import React, { useState } from 'react'
import {
    AppBar,Toolbar,Typography,IconButton
} from '@mui/material'
import { Menu } from '@mui/icons-material'

import SideBar from '../UI/SideBar'

function Navbar() {
    


  return (
    <>
    <AppBar>
        <Toolbar>
            <Typography variant="h6">
            DMS Portal
            </Typography>
        </Toolbar>
    </AppBar>
    </>
  )
}

export default Navbar
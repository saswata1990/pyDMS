import React from 'react'
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

import DescriptionIcon from "@mui/icons-material/Description";
import PeopleIcon from "@mui/icons-material/People";
import Dashboard from "@mui/icons-material/Dashboard"
import FileUploadIcon from '@mui/icons-material/FileUpload';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import PasswordIcon from '@mui/icons-material/Password';


const adminMenu = [
  {
    name:"Dashboard",
    icon: <Dashboard />
  },
  {
    name:"Documents",
    icon: <DescriptionIcon />
  },
  {
    name:"Upload",
    icon: <FileUploadIcon />
  },
  {
    name:"Users",
    icon: <PeopleIcon />
  },
  {
    name:"Audit Logs",
    icon: <VerifiedUserIcon />
  },
];

const userMenu = [
  {
    name:"Dashboard",
    icon: <Dashboard />
  },
  {
    name:"Documents",
    icon: <DescriptionIcon />
  },
  {
    name:"Change Password",
    icon: <PasswordIcon />
  },
  "Change Password"
];


export default function SideBar() {
  return (
    <Drawer variant="temporary" >

      <List>

        {userMenu.map(item => (
          <ListItemButton key={item.name}>
            {item.icon}
            <ListItemText
              primary={item.name}
              sx={{ ml: 2 }}
            />
          </ListItemButton>
        ))}

      </List>

    </Drawer>
  )
}

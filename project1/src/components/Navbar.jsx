import { AppBar,styled,Avatar, Toolbar,Box, Typography, InputBase, Badge, Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import {borderRadius} from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';


const StyledToolbar = styled(Toolbar)({
    disply: "flex",
    justifyContent: "space-between",
});

const Search =styled("div")(({ theme }) => ({
    backgroundColor:"white",
    padding:"0 10px",
    borderRadius: theme.shape.borderRadius,
    width:"40%"
}));
const Icons=styled(Box)(({ theme }) => ({display:"none",alignItems:"center", gap:"20px", [theme.breakpoints.up("sm")]:{
    display:"flex"
} 
}));
const UserBox=styled(Box)(({ theme }) => ({display:"flex",alignItems:"center", gap:"10px", [theme.breakpoints.up("sm")]:{
    display:"none"
} }));
const Navbar = () => {
    const [open, setOpen]= useState(false)
    return (
        <AppBar position="sticky"> 
            <StyledToolbar>
           <Typography variant="h6" sx={{display:{xs:"none", sm:"block"}}}>SOCIALMEDIA</Typography>
           <InstagramIcon sx={{display:{xs:"block", sm:"none"}}}/>
           <Search><InputBase placeholder="search....."/></Search>
           <Icons>
            <Badge badgeContent={4} color="error">
                <MailIcon />
            </Badge>
            <Badge badgeContent={2} color="error">
                <NotificationsIcon/>
            </Badge>
            <Avatar sx={{width:30, height:30}} src="https://hips.hearstapps.com/hmg-prod/images/pale-purple-cosmos-flower-1656258166.jpeg?crop=1.00xw:0.834xh;0,0.160xh"
            onClick={e=>setOpen(true)}
            />
           </Icons>
           <UserBox onClick={e=>setOpen(true)}>
             <Avatar sx={{width:30, height:30}} src="https://hips.hearstapps.com/hmg-prod/images/pale-purple-cosmos-flower-1656258166.jpeg?crop=1.00xw:0.834xh;0,0.160xh"/>
           <Typography variant="span">Nandu</Typography>
           </UserBox>
            </StyledToolbar>
            <Menu
            id="demo-positioned-button" aria-labelledby="demo-positioned-button" open={open} onClose={e=>setOpen(false)}
             anchorOrigin={{vertical:'top',horizontal:'right',}} transformOrigin={{vertical:'top',horizontal:'right',}}>
                <MenuItem>Profile</MenuItem>
                <MenuItem>My account</MenuItem>
                <MenuItem>Logout</MenuItem>
            </Menu>
        </AppBar>
    )
};
export default Navbar;
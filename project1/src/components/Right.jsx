import React from "react";
import {Box, Typography,Avatar,AvatarGroup, ImageList, ImageListItem} from '@mui/material'

const Right = () => {
    return (
        <Box flex={2} p={2}sx={{display:{xs:"none", sm:"block"}}}>
   <Box position="fixed" width={300}>
    <Typography variant="h6" fontWeight={100}>Online Friends</Typography>
    <AvatarGroup max={7}>
  <Avatar alt="Puneeth" src="https://preview.redd.it/still-cant-believe-that-its-been-2years-without-this-smile-v0-rup2mfujp1xb1.jpg?width=640&crop=smart&auto=webp&s=5daa7c542caa5a20746294f6ccb76a6cb674cfd3" />
 <Avatar alt="Mithu" src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixMUT-tvYkn-4K0khhYC3lKHV_mRmBGpc0g&s" />
  <Avatar alt="Jungkook" src="https://i.pinimg.com/736x/60/d8/00/60d8001ec3434e228326bc7fb0ba6913.jpg" />
  <Avatar alt="Lisa" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJjmLW7GmUGnH6utd4wFrIr7dddGf2rHTOLA&s" />
  <Avatar alt="Sai Pallavi" src="https://www.kalakarhouse.com/wp-content/uploads/2024/04/adInventory2Fads2FSai_Pallavi-2_1710491170428.webp" />
  <Avatar alt="Anushka" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH9VYt5O7EjygQRdniJds7X82mLTFg0ZCRcA&s"/>
  <Avatar alt="Jashu" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS011dKIQK6_Ls1uRLLBcvBr4L_pbzHQ0Avyg&s"/>
    <Avatar alt="Puneeth" src="https://preview.redd.it/still-cant-believe-that-its-been-2years-without-this-smile-v0-rup2mfujp1xb1.jpg?width=640&crop=smart&auto=webp&s=5daa7c542caa5a20746294f6ccb76a6cb674cfd3" />
 <Avatar alt="Mithu" src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixMUT-tvYkn-4K0khhYC3lKHV_mRmBGpc0g&s" />
  <Avatar alt="Jungkook" src="https://i.pinimg.com/736x/60/d8/00/60d8001ec3434e228326bc7fb0ba6913.jpg" />
  <Avatar alt="Lisa" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJjmLW7GmUGnH6utd4wFrIr7dddGf2rHTOLA&s" />
  <Avatar alt="Sai Pallavi" src="https://www.kalakarhouse.com/wp-content/uploads/2024/04/adInventory2Fads2FSai_Pallavi-2_1710491170428.webp" />
  <Avatar alt="Anushka" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH9VYt5O7EjygQRdniJds7X82mLTFg0ZCRcA&s"/>
  <Avatar alt="Jashu" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS011dKIQK6_Ls1uRLLBcvBr4L_pbzHQ0Avyg&s"/>
</AvatarGroup>
<Typography variant="h6" fontWeight={100} mt={2} mb={2}>
    Latest Photos
</Typography>
<ImageList cols={3} rowHeight={100} gap={5}>
    <ImageListItem>
        <img src="https://images.unsplash.com/photo-1551963831-b3b1ca40c98e" alt=""/>
    </ImageListItem>
    <ImageListItem>
        <img src="https://images.unsplash.com/photo-1551782450-a2132b4ba21d" alt=""/>
    </ImageListItem>
    <ImageListItem>
        <img src="https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c" alt=""/>
    </ImageListItem>
    <ImageListItem>
        <img src="https://images.unsplash.com/photo-1522770179533-24471fcdba45" alt=""/>
    </ImageListItem>
    <ImageListItem>
        <img src="https://images.unsplash.com/photo-1589118949245-7d38baf380d6" alt=""/>
    </ImageListItem>
</ImageList>
<Typography variant="h6" fontWeight={100} mt={2} mb={2}>
Latest Conversations
</Typography>
   </Box>
    </Box>
   
    )
};
export default Right;

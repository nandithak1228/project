import { Avatar, Card, CardActions, CardContent, CardHeader, CardMedia,  Checkbox,  IconButton, Typography } from "@mui/material";
import React from "react";
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";


const Post = () => {
    return (
        <Card sx={{margin:5}}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: "red" }} aria-label="recipe">
            M
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title="MDCooking"
        subheader="November 1, 2025"
      />
      <CardMedia
        component="img"
        height="20%"
        image="https://srikrishnasweetshouse.com/cdn/shop/files/Badhusha_1.jpg?crop=center&height=710&v=1737033175&width=1066"
        alt="Badusha"
        sx={{objectFit:"cover"}}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Badusha is a traditional Indian sweet pastry, often described as the Indian version of a glazed doughnut, though it has a distinct texture. 
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton aria-label="add to favorites">
            <Checkbox icon={<FavoriteBorder />} checkedIcon={<Favorite sx={{color:"red"}} />}/>
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
      </CardActions>
    </Card>
    )
}

export default Post;
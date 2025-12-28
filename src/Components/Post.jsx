import React from "react";
import "./post.css";
import Avatar from "@mui/material/Avatar";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import NearMeIcon from "@mui/icons-material/NearMe";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const Post = ({ proFilePic, message, timeStamp, userName, image }) => {
  return (
    <div className="post">
      <div className="post_top">
        <Avatar src={proFilePic} className="post_avatar" />
        <div className="post_top_info">
          <h3>{userName}</h3>
          <p>{timeStamp}</p>
        </div>
      </div>
      <div className="post_bottom">{message}</div>
      <div className="post_image">
        <img src={image} />
      </div>
      <div className="post_options">
        <div className="post_option">
          <ThumbUpIcon className="icon" />
          <p>Like</p>
        </div>
        <div className="post_option">
          <ChatBubbleOutlineIcon />
          <p>Comment</p>
        </div>
        <div className="post_option">
          <NearMeIcon />
          <p>Share</p>
        </div>
        <div className="post_option">
          <AccountCircleIcon />
          <ExpandMoreIcon />
        </div>
      </div>
    </div>
  );
};

export default Post;

import React from "react";
import "./story.css";
import Avatar from "@mui/material/Avatar";

const Story = ({ image, title, ProfileSrc }) => {
  return (
    <div className="story" style={{ backgroundImage: `url(${image})` }}>
      <Avatar className="story_avatar" src={ProfileSrc} />
      <h4>{title}</h4>
    </div>
  );
};

export default Story;

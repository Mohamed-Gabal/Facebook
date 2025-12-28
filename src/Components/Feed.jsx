import React from "react";
import "./feed.css";
import StoryReel from "./StoryReel";
import MessageSender from "./MessageSender";
import Post from "./Post";

const Feed = () => {
  return (
    <div className="feed">
      <StoryReel />
      <MessageSender />
      <Post
        proFilePic="./image/photo.jpg"
        message="WOW this works!"
        timeStamp="This is a Timestamp"
        userName="Gabal"
        image="./image/option1.jpg"
      />
      <Post
        proFilePic="./image/ahmed.jpg"
        message="WOW this works!"
        timeStamp="This is a Timestamp"
        userName="Ahmed Ali"
        image="./image/option2.jpg"
      />
      <Post
        proFilePic="./image/karim.jpg"
        message="WOW this works!"
        timeStamp="This is a Timestamp"
        userName="Kiroo"
        image="./image/option3.jpg"
      />
    </div>
  );
};

export default Feed;

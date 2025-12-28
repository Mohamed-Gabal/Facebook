import React from "react";
import "./storyReel.css";
import Story from "./Story";

const StoryReel = () => {
  return (
    <div className="story_reel">
      <Story
        image="./image/photo.jpg"
        ProfileSrc="./image/photo.jpg"
        title="Gabal"
      />
      <Story
        image="./image/ahmed.jpg"
        ProfileSrc="./image/ahmed.jpg"
        title="Ahmed Ali"
      />
      <Story
        image="./image/bego.jpg"
        ProfileSrc="./image/bego.jpg"
        title="Muhammed El Shikh"
      />
      <Story
        image="./image/karim.jpg"
        ProfileSrc="./image/karim.jpg"
        title="Kiroo"
      />
      <Story
        image="./image/mostava.jpg"
        ProfileSrc="./image/mostava.jpg"
        title="Mostafa Mohamed"
      />
    </div>
  );
};

export default StoryReel;

import React, { useState } from "react";
import "./messageSender.css";
import Avatar from "@mui/material/Avatar";
import VideocamIcon from "@mui/icons-material/Videocam";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";

const MessageSender = () => {
  const [input, setInput] = useState("");
  const [imgUrl, setImgUrl] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();

    setInput("");
    setImgUrl("");
  };
  return (
    <div className="message_sender">
      <div className="message_sender_top">
        <Avatar />
        <form>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="message_sender_input"
            placeholder="What,s on your mind?"
          />
          <input
            value={imgUrl}
            onChange={(e) => setImgUrl(e.target.value)}
            placeholder="image URL (Optional)"
          />
          <button onClick={handelSubmit} type="submit">
            Hidden submit
          </button>
        </form>
      </div>
      <div className="message_sender_bottom">
        <div className="message_sender_option">
          <VideocamIcon style={{ color: "red" }} />
          <h3>Live Video</h3>
        </div>
        <div className="message_sender_option">
          <PhotoLibraryIcon style={{ color: "green" }} />
          <h3>Photo/Video</h3>
        </div>
        <div className="message_sender_option">
          <EmojiEmotionsIcon style={{ color: "orange" }} />
          <h3>Feeling/Activity</h3>
        </div>
      </div>
    </div>
  );
};

export default MessageSender;

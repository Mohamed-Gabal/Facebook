import React from "react";
import "./sidebar.css";
import SidebarRow from "./SidebarRow";
import EmojiFlagsIcon from "@mui/icons-material/EmojiFlags";
import PeopleIcon from "@mui/icons-material/People";
import ChatIcon from "@mui/icons-material/Chat";
import StorefrontIcon from "@mui/icons-material/Storefront";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <SidebarRow src="./image/photo.jpg" title="Gabal" />
      <SidebarRow
        Icon={<LocalHospitalIcon className="icon" />}
        title="COVID-19 Information Center"
      />
      <SidebarRow Icon={<EmojiFlagsIcon className="icon" />} title="Pages" />
      <SidebarRow Icon={<PeopleIcon className="icon" />} title="Friends" />
      <SidebarRow Icon={<ChatIcon className="icon" />} title="Messenger" />
      <SidebarRow
        Icon={<StorefrontIcon className="icon" />}
        title="MarketPlace"
      />
      <SidebarRow Icon={<VideoLibraryIcon className="icon" />} title="Videos" />
      <SidebarRow
        Icon={<ExpandMoreIcon className="icon" />}
        title="MarketPlace"
      />
    </div>
  );
};

export default Sidebar;

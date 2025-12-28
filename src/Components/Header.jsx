import "./header.css";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import FlagIcon from "@mui/icons-material/Flag";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import ForumIcon from "@mui/icons-material/Forum";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Avatar from "@mui/material/Avatar";

const Header = () => {
  return (
    <div className="header">
      <div className="header_left">
        <img src="./image/logo.png"></img>
        <div className="header_input">
          <SearchIcon />
          <input type="text" placeholder="Search Facebook"></input>
        </div>
      </div>
      <div className="header_center">
        <div className="header_option active">
          <HomeIcon className="icon" style={{ fontSize: "large" }} />
        </div>
        <div className="header_option">
          <FlagIcon className="icon" style={{ fontSize: "large" }} />
        </div>
        <div className="header_option">
          <SubscriptionsIcon className="icon" style={{ fontSize: "large" }} />
        </div>
        <div className="header_option">
          <StorefrontIcon className="icon" style={{ fontSize: "large" }} />
        </div>
        <div className="header_option">
          <SupervisedUserCircleIcon
            className="icon"
            style={{ fontSize: "large" }}
          />
        </div>
      </div>
      <div className="header_right">
        <div className="header_info">
          <Avatar src="./image/photo.jpg" />
          <h4>ss_Gabal</h4>
        </div>
        <IconButton>
          <AddIcon />
        </IconButton>
        <IconButton>
          <ForumIcon />
        </IconButton>
        <IconButton>
          <NotificationsActiveIcon />
        </IconButton>
        <IconButton>
          <ExpandMoreIcon />
        </IconButton>
      </div>
    </div>
  );
};

export default Header;

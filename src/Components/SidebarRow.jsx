import React from 'react';
import "./sidebarRow.css";

const SidebarRow = ({ title, Icon, src }) => {
  return (
    <div className='sidebar_row'>
      {src && <img src={src} alt={title} />}
      {Icon && Icon}
      <h4>{title}</h4>
    </div>
  );
}

export default SidebarRow;

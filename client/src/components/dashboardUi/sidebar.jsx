import React from "react";
import { LinkBtnIcon } from "../sharedUi/buttons";
function Sidebar() {
  const subPages = [
    {
      text: " Menu",
      imgSrc: "/nav/menu.svg",
      link: "/dashboard",
    },
    {
      text: "Home",
      imgSrc: "/nav/home.svg",
      link: "/",
    },
    {
      text: "Profile",
      imgSrc: "/nav/profile.svg",
      link: "profile",
    },
    {
      text: "Explore",
      imgSrc: "/nav/explore.svg",
      link: "explore",
    },
    {
      text: "Settings",
      imgSrc: "/nav/settings.svg",
      link: "settings",
    },
  ];
  return (
    <aside className="z-40 bg-primary fixed top-12 left-0 bottom-0 w-12 hover:w-40 overflow-x-clip duration-300 p-3 border-r-2 border-lavender">
      {subPages.map((page) => (
        <LinkBtnIcon
          key={page.text + "subpage"}
          to={page.link}
          text={page.text}
          imgSrc={page.imgSrc}
        />
      ))}
    </aside>
  );
}

export default Sidebar;

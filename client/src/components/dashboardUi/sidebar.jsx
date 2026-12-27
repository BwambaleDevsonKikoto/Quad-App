import { toast } from "react-toastify";
import { LinkBtnIcon } from "../sharedUi/buttons";
import { logout } from "../../redux/reducers/user";
import { useDispatch, useSelector } from "react-redux";

function Sidebar() {
  const dispatch = useDispatch();
  const { account, theme } = useSelector((state) => state);
  const { user } = account;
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
  ];
  return (
    <aside
      className={`z-40 ${theme.currentTheme === "light" ? "bg-primary" : "bg-charcoal-700"} fixed top-12 left-0 bottom-0 w-12 hover:w-40 overflow-x-clip duration-300 p-3 border-r-2 border-lavender`}
    >
      {subPages.map((page) => (
        <LinkBtnIcon
          key={page.text + "subpage"}
          to={page.link}
          text={page.text}
          imgSrc={page.imgSrc}
        />
      ))}
      {user.role === "admin" && (
        <LinkBtnIcon
          key={"quad-Users"}
          to={"users"}
          text={"Users"}
          imgSrc={"/admin/users.svg"}
        />
      )}
      <button
        onClick={() => {
          toast.success("Logging out", {
            autoClose: 1000,
          });
          setTimeout(() => dispatch(logout()), 1150);
        }}
        type="button"
        className="cursor-pointer -ms-5 mb-2 flex justify-start items-center text-xl rounded-md px-2 py-1 w-40  hover:bg-lavender/30"
      >
        <img
          src="/logout.svg"
          alt="logout icon"
          className=" size-8 shrink-0  bg-lavender/30 p-1 rounded-lg ms-1 me-2"
        />
        <span className=" text-red-600">Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;

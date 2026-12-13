import { NavLink, Link } from "react-router-dom";
export function NavLinkBtn({ text, to, moreStyles }) {
  return (
    <NavLink
      to={to}
      className={`rounded-4xl text-primary px-2 py-1 ms-2 bg-accent hover:bg-charcoal-600 hover:text-primary active:scale-105 ${moreStyles}`}
    >
      {text}
    </NavLink>
  );
}

export function LinkBtn({ to, text }) {
  return (
    <Link
      to={to}
      className="bg-accent text-primary text-xl rounded-4xl px-2 py-1 ms-2  hover:bg-charcoal-600 hover:text-primary active:scale-105"
    >
      {text}
    </Link>
  );
}

export function LinkBtnIcon({ to, text, imgSrc }) {
  return (
    <Link
      to={to}
      className="-ms-5 mb-2 flex justify-start items-center text-xl rounded-md px-2 py-1 w-full  hover:bg-lavender/30"
    >
      <span className="size-8 shrink-0  bg-lavender/30 p-1 rounded-lg ms-1 me-2 flex justify-center items-center">
        <img src={imgSrc} className="size-8 " alt={text + " " + "icon"} />
      </span>
      <span>{text}</span>
    </Link>
  );
}

export function ActionBtn({ onClick, text, styles, input }) {
  return (
    <button
      type="button"
      onClick={() => onClick(input ? input : null)}
      className={`cursor-pointer bg-accent text-primary text-xl rounded-4xl px-2 py-1 ms-2  hover:bg-charcoal-600 hover:text-primary active:scale-105 ${styles}`}
    >
      {text}
    </button>
  );
}
export function DownloadLink({ link, fileTyp, fileExtension }) {
  return (
    <a
      download={`quad-${fileTyp}-${new Date().toLocaleDateString()}.${fileExtension}`}
      className="text-decoration-none cursor-pointer bg-accent text-primary text-xl rounded-4xl px-2 py-1 ms-2  hover:bg-charcoal-600 hover:text-primary active:scale-105"
      href={link}
    >
      Download & Save
    </a>
  );
}
export function ActionBtnImgIcon({ imgSrc, onClick, text, styles, input }) {
  return (
    <button
      type="button"
      onClick={() => onClick(input ? input : null)}
      className={`cursor-pointer bg-accent text-primary max-md:text-md text-xl rounded-4xl px-2 py-1 ms-2  hover:bg-charcoal-600 hover:text-primary active:scale-105 ${styles}`}
    >
      <img src={imgSrc} alt={text} className="inline mx-1 max-md:hidden" />
      <span>{text}</span>
    </button>
  );
}

export function ActionBtnImgIconSm({ imgSrc, onClick, text, styles, input }) {
  return (
    <button
      type="button"
      onClick={() => onClick(input ? input : null)}
      className={`cursor-pointer border-2 border-charcoal-700 bg-accent/70 text-primary text-sm rounded-4xl p-1 ms-2   ${styles}`}
    >
      <img src={imgSrc} alt={text} className="inline mx-1" />
      <span>{text}</span>
    </button>
  );
}

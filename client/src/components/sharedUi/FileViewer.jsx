import { DownloadLink } from "./buttons";

function FileViewer({ imgSrc, dummyImgSrc, name, generated, format }) {
  return (
    <div className="place-items-center place-content-center w-full sm:w-1/2  h-auto sm:m-5 rounded-2xl bg-lavender/20 px-5 pt-2 pb-5 ">
      <h4>
        Your generated {generated} {!imgSrc && "will appear here"}
      </h4>
      <img
        src={imgSrc ? imgSrc : dummyImgSrc}
        className={`  sm:size-80 md:size-96  my-5 sm:mx-3 rounded-2xl border-3 border-accent ${imgSrc?'bg-primary':"bg-charcoal-700"}`}
        alt={name}
      />
      {imgSrc && (
        <DownloadLink
          fileExtension={format}
          fileTyp={generated}
          link={imgSrc}
        />
      )}
    </div>
  );
}

export default FileViewer;

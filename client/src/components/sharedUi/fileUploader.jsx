import { InputSubmit } from "./inputs";
export default function FileUploader({ inputValueText }) {
  return (
    <form>
      <div className="my-4 rounded-3xl input-cont h-80 relative border-3 border-lavender border-dotted">
        <input
          title="No file chosen, Click or drag and drop to upload"
          type="file"
          className="h-full w-full opacity-0"
        />
        <img
          src="/tools/upload.svg"
          className="absolute top-[50%] left-[50%] transform-[translate(-50%,-50%)] size-10"
          alt="upload icon"
        />
      </div>
      <InputSubmit value={inputValueText} />
    </form>
  );
}

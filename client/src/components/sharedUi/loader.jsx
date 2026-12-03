function PageLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-charcoal-700">
      <img src="/quad-loader.svg" alt="Loading" width={220} />
    </div>
  );
}

export function PageSpinner() {
  return (
    <div className="grid min-h-screen place-items-center ">
      <img src="/quad-spinner.svg" alt="Spinning" width={220} />
    </div>
  );
}

export default PageLoader;

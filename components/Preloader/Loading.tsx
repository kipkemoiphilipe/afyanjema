import Loader from "./Loader";

// Shown while a page is still loading during navigation
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader />
    </div>
  );
}

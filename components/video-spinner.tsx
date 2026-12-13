import { LoaderCircle } from "lucide-react";

// Shown over a video card while the video is still downloading.
export function VideoSpinner() {
  return (
    <div role="status" aria-label="Loading video" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <span className="rounded-full bg-black/60 p-3">
        <LoaderCircle className="h-8 w-8 animate-spin text-white" />
      </span>
    </div>
  );
}

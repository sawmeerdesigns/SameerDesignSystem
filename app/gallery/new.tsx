import NewCrmGallery from "./new-crm";
import NewBaseGallery from "./new-base";
import NewStatesGallery from "./new-states";

/** Components and states built from the Gaps backlog (high priority first). Section anchors: `new-<title>`. */
export default function NewGallery() {
  return (
    <div className="flex flex-col gap-12">
      <NewCrmGallery />
      <NewBaseGallery />
      <NewStatesGallery />
    </div>
  );
}

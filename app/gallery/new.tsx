import NewCrmGallery from "./new-crm";
import NewBaseGallery from "./new-base";
import NewStatesGallery from "./new-states";
import NewCrm2Gallery from "./new-crm-2";
import NewBase2Gallery from "./new-base-2";
import NewStates2Gallery from "./new-states-2";

/** Components and states built from the Gaps backlog (high priority first). Section anchors: `new-<title>`. */
export default function NewGallery() {
  return (
    <div className="flex flex-col gap-12">
      <NewCrmGallery />
      <NewBaseGallery />
      <NewStatesGallery />
      <NewCrm2Gallery />
      <NewBase2Gallery />
      <NewStates2Gallery />
    </div>
  );
}

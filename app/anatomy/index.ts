import type { AnatomyRegistry } from "./types";
import { ANATOMY as forms } from "./forms";
import { ANATOMY as navigation } from "./navigation";
import { ANATOMY as overlays } from "./overlays-feedback";
import { ANATOMY as dataDisplay } from "./data-display";
import { ANATOMY as cards } from "./cards";
import { ANATOMY as ai } from "./ai";
import { ANATOMY as fresh } from "./new";

export const ANATOMY: AnatomyRegistry = { ...forms, ...navigation, ...overlays, ...dataDisplay, ...cards, ...ai, ...fresh };

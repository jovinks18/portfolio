import type { IconType } from "react-icons";
import {
  LuBox,
  LuBraces,
  LuChartColumn,
  LuChartLine,
  LuCode,
  LuFoldVertical,
  LuHeadset,
  LuHeart,
  LuLayoutDashboard,
  LuMessagesSquare,
  LuMic,
  LuPenTool,
  LuScanEye,
  LuTerminal,
  LuUsers,
  LuUtensils,
  LuWorkflow,
} from "react-icons/lu";

/** Line icon per project slug. A new project shows a plain box until it gets one here. */
export const projectIcons: Record<string, IconType> = {
  linea: LuHeadset,
  donna: LuHeart,
  "ravenstack-cs-analysis": LuChartColumn,
  "localops-agent-swarm": LuTerminal,
  "vocal-pantry": LuUtensils,
  "visionaudit-ai": LuScanEye,
  unimeet: LuUsers,
  "minify-context": LuFoldVertical,
  "local-schema-compiler": LuBraces,
  "vocal-mind": LuMic,
  "my-dash": LuLayoutDashboard,
};

/** Line icon per toolbox group label. */
export const toolIcons: Record<string, IconType> = {
  "Data & BI": LuChartLine,
  "Customer & Ops": LuMessagesSquare,
  "AI & Automation": LuWorkflow,
  "Product & Design": LuPenTool,
  "Engineering-lite": LuCode,
};

export const fallbackIcon: IconType = LuBox;

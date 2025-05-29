import {
  HiOutlineChatBubbleBottomCenter,
  HiOutlineDocumentText,
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineCreditCard,
} from "react-icons/hi2";

export const navroutes = [
  {
    name: "chat",
    path: "/dashboard/chat",
    Icon: HiOutlineChatBubbleBottomCenter,
  },
  {
    name: "documents",
    path: "/dashboard/documents",
    Icon: HiOutlineDocumentText,
  },
  {
    name: "conversations",
    path: "/dashboard/conversations",
    Icon: HiOutlineClock,
  },
  { name: "settings", path: "/dashboard/settings", Icon: HiOutlineCog6Tooth },
  {
    name: "subscription",
    path: "/dashboard/subscription",
    Icon: HiOutlineCreditCard,
  },
];

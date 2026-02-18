import {
  Home,
  User,
  Users2,
  FileText,
  Briefcase,
  PieChart,
  UsersRound
} from "lucide-react"
import { NavItemProps } from "./GlobalUtils";

export const SideBarItems: NavItemProps[] = [
  { label: "Home", href: "/", icon: Home, isNested: false, },
  { label: "My Info", href: "/", icon: User, isNested: true, },
  { label: "People", href: "/people", icon: UsersRound, isNested: false, },

  {
    label: "Team Management",
    icon: Users2,
    isNested: true,
    href: "/teammanagement/timesheet",
    children: [
      { label: "Timesheet", href: "/teammanagement/timesheet" },
      { label: "Reimbursement", href: "/" },
    ],
  },

  { label: "Project Setup", href: "/", icon: FileText, isNested: true, },
  { label: "Hiring", href: "/", icon: Briefcase, isNested: false, },
  { label: "Report", href: "/", icon: PieChart, isNested: false, },
]

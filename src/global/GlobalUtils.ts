import type { LucideIcon } from 'lucide-react';
import { StaticImageData } from 'next/image';

export interface NestedChildrenProps {
  label: string;
  href: string;
}

export interface NavItemProps {
  href?: string;
  label: string;
  base?: string;
  isNested?: boolean;
  icon: LucideIcon;
  children?: NestedChildrenProps[];
}

export interface SideBarStateType {
  isCollapsed: boolean;
}

export interface PeopleProps {
  id: number;
  name: string;
  userImage: StaticImageData;
  icon: string;
  role: string;
}

export interface PageHeaderProps {
  isPeoplePage: boolean;
  value: string;
  onChange: (v: string) => void;
}

export type TimesheetSummaryItem = {
  id: number;
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  bg: string;
};

export type TimesheetColumn = {
  key: string;
  label: string;
  icon?: LucideIcon;
};

export interface TimesheetTableRow {
  id: number;
  name: string;
  avatar: StaticImageData;
  total: string;
  regular: string;
  overtime: string;
  ot2: string;
  holiday: string;
}

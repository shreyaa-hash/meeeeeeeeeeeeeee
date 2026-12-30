export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'beyond'
  | 'contact'
  | 'nyra';

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01', href: '#home' },
  { id: 'about', label: 'About', index: '02', href: '#about' },
  { id: 'projects', label: 'Projects', index: '03', href: '#projects' },
  { id: 'skills', label: 'Skills', index: '04', href: '#skills' },
  { id: 'contact', label: 'Contact', index: '05', href: '#contact' },
];

export const RAIL_ITEMS: NavItem[] = [
  { id: 'home', label: 'INTRO', index: '01', href: '#home' },
  { id: 'about', label: 'About', index: '02', href: '#about' },
  { id: 'projects', label: 'Projects', index: '03', href: '#projects' },
  { id: 'skills', label: 'Skills', index: '04', href: '#skills' },
  { id: 'contact', label: 'CONTACT', index: '05', href: '#contact' },
];

export const NYRA_NAV_ITEM: NavItem = {
  id: 'nyra',
  label: 'NYRA AI',
  index: '06',
  href: '#nyra',
};

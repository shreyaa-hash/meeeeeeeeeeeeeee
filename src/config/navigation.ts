export type SectionId = 'home' | 'projects' | 'skills' | 'about' | 'contact' | 'nyra';

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Projects', index: '02', href: '#projects' },
  { id: 'skills', label: 'Skills', index: '03', href: '#skills' },
  { id: 'about', label: 'About', index: '04', href: '#about' },
  { id: 'contact', label: 'Contact', index: '05', href: '#contact' },
];

export const NYRA_NAV_ITEM: NavItem = {
  id: 'nyra',
  label: 'NYRA AI',
  index: '06',
  href: '#nyra',
};

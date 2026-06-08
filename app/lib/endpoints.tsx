import {
  HomeIcon,
  UserGroupIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';


export const links = [
  {
    name: 'Home',
    href: '/',
    icon: HomeIcon,
  },
  {
    name: 'Business Permits',
    href: 'invoices',
    icon: DocumentDuplicateIcon,
  },
  {
    name: 'Users',
    href: 'customers',
    icon: UserGroupIcon,
  },
] as const;
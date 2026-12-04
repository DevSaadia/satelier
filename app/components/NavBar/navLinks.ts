type NavLink = {
  name: string;
  href: string;
  external?: boolean;
};

type NavGroup = {
  name: string;
  items: NavLink[];
};

type NavItem = NavLink | NavGroup;

const navLinks: NavItem[] = [
  { name: "Home", href: "/" },
  // {name: "About", href: "/about"},
  {
    name: "Photos",
    items: [
      { name: "Concerts", href: "/photos/concerts" },
      { name: "Events", href: "/photos/events" },
      { name: "Weddings", href: "/photos/weddings" },
      // { name: "Portraiture", href: "/photos/portraiture" },
    ],
  },
  { name: "Films", href: "/films" },
  { name: "Contact", href: "https://satelier.mypixieset.com/", external: true },
];

export default navLinks;

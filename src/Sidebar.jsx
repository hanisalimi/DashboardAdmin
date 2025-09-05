import { useState } from "react";
import {
  MdDashboard,
  MdOutlineWidgets,
  MdDescription,
  MdApps,
  MdLock,
  MdTableChart,
  MdInsertChart,
  MdMap,
  MdPages,
} from "react-icons/md";
import { FaLayerGroup, FaReact } from "react-icons/fa";
import { BiSolidKey } from "react-icons/bi";
import { Link } from "react-router-dom";
const staticMenus = [
  {
    section: "MAIN",
    menus: [
      {
        title: "Dashboards",
        icon: <MdDashboard size={20} />,
        items: [],
      },
    ],
  },
  {
    section: "GENERAL",
    menus: [
      {
        title: "UiElements",
        icon: <MdOutlineWidgets size={20} />,
        items: [],
      },
      {
        title: "AdvancedUi",
        icon: <FaLayerGroup size={20} />,
        items: [],
      },
      {
        title: "Utilities",
        icon: <MdLock size={20} />,
        items: [],
      },
    ],
  },
];

const sectionData = [
  {
    title: "PAGES AND FORMS",
    menus: [
      {
        title: "Pages",
        icon: <MdPages size={20} />,
        items: ["Profile", "Settings", "Invoice"],
      },
      {
        title: "Forms",
        icon: <MdDescription size={20} />,
        items: ["Login", "Register", "Forgot Password"],
      },
    ],
  },
  {
    title: "WEB APPS",
    menus: [
      {
        title: "NewApps",
        icon: <MdApps size={20} />,
        items: ["Chat", "Calendar", "Mailbox"],
      },
      {
        title: "NestedMenu",
        icon: <MdApps size={20} />,
        items: ["Level 1", "Level 2", "Level 3"],
      },
      {
        title: "Authentication",
        icon: <BiSolidKey size={20} />,
        items: ["Sign In", "Sign Up", "Reset"],
      },
    ],
  },
  {
    title: "TABLES & CHARTS",
    menus: [
      {
        title: "Tables",
        icon: <MdTableChart size={20} />,
        items: ["Simple Table", "Data Table"],
      },
      {
        title: "Charts",
        icon: <MdInsertChart size={20} />,
        items: ["Line Chart", "Bar Chart", "Pie Chart"],
      },
    ],
  },
  {
    title: "MAPS & ICONS",
    menus: [
      {
        title: "Maps",
        icon: <MdMap size={20} />,
        items: ["Google Map", "Leaflet Map", "Mapbox Map"],
      },
      {
        title: "Icons",
        icon: <FaReact size={20} />,
        items: ["Material", "FontAwesome", "BoxIcons"],
      },
    ],
  },
];

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState({});

  const toggleMenu = (sectionIdx, menuIdx) => {
    const key = `${sectionIdx}-${menuIdx}`;
    setOpenMenu((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="w-full min-h-screen bg-base-200 text-base-content shadow-md">
      <div className="p-4 font-bold text-2xl tracking-tight flex items-center gap-2">
        <span className="w-7 h-7 bg-primary inline-flex items-center justify-center rounded">
          <MdDashboard size={20} />
        </span>
        Nixlot
      </div>
      <nav>
        {staticMenus.map((group) => (
          <div key={group.section} className="mb-3">
            <div className="px-6 py-2 text-xs font-semibold text-base-content/60 uppercase">
              {group.section}
            </div>
            <ul className="menu w-full">
              {group.menus.map((menu) => (
                <Link
                  to={`/${menu.title}`}
                  key={menu.title}
                  className="w-full relative mb-1"
                >
                  <button className="flex items-center gap-2 w-full px-2 py-2 rounded hover:bg-base-300 focus:outline-none">
                    {menu.icon}
                    <span className="text-base font-medium">{menu.title}</span>
                  </button>
                </Link>
              ))}
            </ul>
          </div>
        ))}
        {sectionData.map((section, sectionIdx) => (
          <div key={section.title} className="mb-3">
            <div className="px-6 py-2 text-xs font-semibold text-base-content/60 uppercase">
              {section.title}
            </div>
            <ul className="menu w-full">
              {section.menus.map((menu, menuIdx) => (
                <Link
                  to={`/${menu.title}`}
                  key={menu.title}
                  className="w-full relative mb-1"
                >
                  <button
                    onClick={() => toggleMenu(sectionIdx, menuIdx)}
                    className="relative flex items-center w-full px-2 py-2 pr-7 rounded hover:bg-base-300 focus:outline-none"
                  >
                    <span className="flex items-center gap-2">
                      {menu.icon}
                      <span className="text-base font-medium">
                        {menu.title}
                      </span>
                    </span>
                    {menu.items.length > 0 && (
                      <svg
                        className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content transition-transform duration-200 ${
                          openMenu[`${sectionIdx}-${menuIdx}`]
                            ? "rotate-90"
                            : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 6l6 6-6 6"
                        />
                      </svg>
                    )}
                  </button>

                  {openMenu[`${sectionIdx}-${menuIdx}`] &&
                    menu.items.length > 0 && (
                      <ul className="pl-10 mt-1 space-y-1">
                        {menu.items.map((item, i) => (
                          <li key={i}>
                            <a className="block px-4 py-1 rounded hover:bg-base-300 text-sm">
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                </Link>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}

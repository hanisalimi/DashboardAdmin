import React from "react";
import Dashboards from "./components/Dashboards";
import UiElements from "./components/UiElements";
import AdvancedUi from "./components/AdvancedUi";
import Utilities from "./components/Utilities";
import Pages from "./components/Pages";
import Forms from "./components/Forms";
import NestedMenu from "./components/NestedMenu";
import Authentication from "./components/Authentication";
import Tables from "./components/Tables ";
import Charts from "./components/Charts";
import Maps from "./components/Maps ";
import Icons from "./components/Icons ";
import NewApps from "./components/NewApps";
import NotFound from "./components/NotFound";
let routes = [
  { path: "/", element: <Dashboards /> },
  { path: "/Dashboards", element: <Dashboards /> },
  { path: "/UiElements", element: <UiElements /> },
  { path: "/AdvancedUi", element: <AdvancedUi /> },
  { path: "/Utilities", element: <Utilities /> },
  { path: "/Pages", element: <Pages /> },
  { path: "/Forms", element: <Forms /> },
  { path: "/NewApps", element: <NewApps /> },
  { path: "/NestedMenu", element: <NestedMenu /> },
  { path: "/Authentication", element: <Authentication /> },
  { path: "/Tables", element: <Tables /> },
  { path: "/Charts", element: <Charts /> },
  { path: "/Maps", element: <Maps /> },
  { path: "/Icons", element: <Icons /> },
  { path: "*", element: <NotFound /> },
];

export default routes;

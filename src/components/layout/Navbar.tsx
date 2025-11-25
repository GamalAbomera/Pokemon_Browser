import { NavLink, useLocation } from "react-router";
import Button from "../ui/atoms/Button";

export default function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;
  const page = pathname === "/" ? "page controls" : "infinte scroll";
  const navList = [
    {
      id: 1,
      name: "Pagenated List",
      path: "/",
    },
    {
      id: 2,
      name: "Infinity Scroll List",
      path: "/infinity-scroll-list",
    },
  ];
  return (
    <nav className="flex flex-col items-center gap-4 px-3 py-4 text-center">
      <h1 className="text-3xl font-bold">⚡Pokédex</h1>
      <p className="text-gray-500">Discover and explore Pokemon with {page}</p>
      <div className="flex gap-2">
        {navList.map((item) => {
          return (
            <NavLink to={item.path}>
              {({ isActive }) => {
                return <Button active={isActive}>{item.name}</Button>;
              }}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

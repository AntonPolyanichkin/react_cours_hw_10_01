import { NavLink, Outlet } from "react-router";
import { routes } from "../router/router";
import style from "./MainLayout.module.scss";
import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

function MainLayout() {
  const childrenRoutes = routes[0].children;
  const { theme, setTheme } = useContext(ThemeContext);
  function handleChangeTheme() {
    if (theme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }
  return (
    <div className={style.layout}>
      <header className={style.header}>
        <nav>
          <ul className={style.navList}>
            {childrenRoutes.map((route, index) => (
              <li key={index} className={style.navItem}>
                <NavLink to={route.path} className={({ isActive }) => (isActive ? style.activeLink : style.link)}>
                  {route.handle.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={style[`${theme}`]}>
        <button onClick={handleChangeTheme}>Theme</button>
        <Outlet />
      </main>

      <footer className={style.footer}>HW 10</footer>
    </div>
  );
}

export default MainLayout;

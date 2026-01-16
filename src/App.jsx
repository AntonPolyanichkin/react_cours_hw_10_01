import { RouterProvider } from "react-router";
import "./App.css";
import router from "./router/router";
import { useContext, useState } from "react";
import { ThemeContext } from "./contexts/ThemeContext";

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <>
      <ThemeContext value={{ theme, setTheme }}>
        <RouterProvider router={router} />
      </ThemeContext>
    </>
  );
}

export default App;

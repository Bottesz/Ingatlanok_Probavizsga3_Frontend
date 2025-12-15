import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

function Layout() {
  return (
    <main className="container">
      <header>
        <Navigation />
      </header>

      <article>
        <Outlet /> {}
      </article>

      <footer>
        <p>Készítette:Polgár Botond</p>
      </footer>
    </main>
  );
}

export default Layout;
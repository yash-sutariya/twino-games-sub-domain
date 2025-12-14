"use client";
import "bootstrap/dist/css/bootstrap.css";
import "../globals.css";
import "../../css/bootstrap.css";
import "../../css/style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Header() {

  return (
    <header className="shadow-md w-full container-fluid p-0"  style={{ maxWidth: "428px" }}>
      <div className="background">
        {/* Top bar */}
        <nav className=" shadow-sm container-fluid p-0">
          <div className="mx-auto p-0 bg-zinc-900">
            <div className="flex justify-between mx-4 items-center h-14">
              {/* Logo - Left */}
              <a href="/" className="flex items-center">
                <img
                  src="/images/games/logo_gameleon3.png"
                  width="200"
                  height="80"
                  alt="Twino Gamez"
                  title="Twino Gamez"
                  className="h-100"
                />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

"use client";
// eslint-disable-next-line @next/next/no-img-element

import { useState } from "react";
import "bootstrap/dist/css/bootstrap.css";
import "../globals.css";
import "../../css/bootstrap.css";
import "../../css/style.css";
import "../../css/all.min.css";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false); // Footer open/close state

  const RecentPosts = [
    { title: "Terms of Use", link: "/terms-conditions" },
    { title: "Privacy Policy", link: "/privacy-policy" },
    { title: "About Us", link: "/about-us" },
    { title: "For Developers", link: "/for-developer" },
    { title: "Contact Us", link: "/contact-us" },
  ];

  const toggleFooter = () => {
    setIsOpen(!isOpen);
  };

  return (
    <footer>
      <div
        className="mx-auto text-white position-relative"
        style={{ maxWidth: "428px" }}
      >
        {/* Header bar */}
        <div
          className={`d-flex align-items-center bg-dark p-3 cursor-pointer ${
            isOpen ? "justify-content-center" : "justify-content-between"
          }`}
          onClick={toggleFooter}
        >
          <img
            src="/images/games/logo_gameleon3.png"
            width="150"
            alt="Twino Gamez"
            title="Twino Gamez"
          />

          {/* Non-clickable text only when footer is closed */}
          {!isOpen && (
            <span
              className="text-white fw-bold ms-3"
              style={{ fontSize: "12px" }}
            >
              Terms, Privacy & other links
            </span>
          )}

          {/* Toggle arrow */}
          {/* Toggle arrow */}
          <span className="fs-3 ms-3">
            <i
              className={`fa-solid ${
                isOpen ? "fa-chevron-down" : "fa-chevron-up"
              }`}
            ></i>
          </span>
        </div>

        {/* Collapsible content */}
        <div
          className="background p-3 pt-4 overflow-hidden transition-all"
          style={{
            maxHeight: isOpen ? "1000px" : "0px",
            transition: "max-height 0.5s ease",
          }}
        >
          <div className="row">
            <div className="col-12 mb-4">
              <p className="text-muted mt-3">
                TwinoGamez is your destination for simple, fast, and free online
                browser gaming. We offer a growing collection of lightweight
                HTML5 games that work instantly on any device-mobile, tablet, or
                desktop-without requiring downloads, sign-ups, or app installs.
              </p>
              <p className="text-muted">
                Our platform is built to deliver a smooth, distraction-free
                experience with no intrusive ads or forced pop-ups, ensuring
                players of all ages can enjoy games safely and comfortably. All
                gameplay is purely for entertainment, with no real-money
                betting, gambling, or cash-out features.
              </p>
              <p className="text-muted">
                At TwinoGamez, our mission is to make fun accessible to everyone
                by providing a clean, user-friendly environment where gaming is
                quick, easy, and always free. Whether you're relaxing, taking a
                break, or looking for casual entertainment, TwinoGamez lets you
                jump into the fun instantly-anytime, anywhere.
              </p>
            </div>

            <div className="col-12 mb-4">
              <div className="d-flex flex-wrap justify-content-center">
                {RecentPosts.map((post, index) => (
                  <span
                    key={index}
                    className="d-flex align-items-center mb-2"
                  >
                    <a href={post.link} className="footer-link">
                      {post.title}
                    </a>

                    {/* Add | only if NOT the last item */}
                    {index !== RecentPosts.length - 1 && (
                      <span className="mx-2">|</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-12 text-center" style={{ fontSize: "10px" }}>
              <p>
                <b>© 2025 TwinoGamez. All rights reserved.</b>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

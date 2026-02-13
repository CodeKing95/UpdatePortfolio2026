import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import AOS from "aos";
import "aos/dist/aos.css";

function Navbar() {
  const [navActive, setNavActive] = useState(false);

  const toggleNav = () => setNavActive((prev) => !prev);
  const closeMenu = () => setNavActive(false);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  // Close mobile menu when resizing up to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1200) setNavActive(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = navActive ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navActive]);

  return (
    <nav className="navbar" data-aos="fade-down">
      <div className="navbar__left" data-aos="fade-right">
        <img src="./img/programming.png" alt="Logo" width="70" height="70" />
      </div>

      {/* Hamburger */}
      <button
        type="button"
        className={`nav__hamburger ${navActive ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleNav();
        }}
        aria-label={navActive ? "Close menu" : "Open menu"}
        aria-expanded={navActive}
        aria-controls="primary-navigation"
        data-aos="fade-left"
      >
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
      </button>

      {/* ✅ Backdrop (ONLY ONE) */}
      {navActive && (
        <div
          className="navbar__backdrop active"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* ✅ Menu (ONLY ONE) */}
      <div
        id="primary-navigation"
        className={`navbar--items ${navActive ? "active" : ""}`}
        onClick={(e) => e.stopPropagation()} // clicking inside menu should NOT close it
      >
        <div className="navbar__menu-header">
          <button
          className="navbar__close"
          onClick={closeMenu}
          aria-label="Close menu">
            X
          </button>
        </div>
        <ul>
          <li>
            <Link
              onClick={closeMenu}
              activeClass="navbar--active-content"
              spy
              smooth
              offset={-80}
              duration={500}
              to="heroSection"
              className="navbar--content"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              onClick={closeMenu}
              activeClass="navbar--active-content"
              spy
              smooth
              offset={-80}
              duration={500}
              to="AboutMe"
              className="navbar--content"
            >
              About Me
            </Link>
          </li>

          <li>
            <Link
              onClick={closeMenu}
              activeClass="navbar--active-content"
              spy
              smooth
              offset={-80}
              duration={500}
              to="MyPortfolio"
              className="navbar--content"
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              onClick={closeMenu}
              activeClass="navbar--active-content"
              spy
              smooth
              offset={-80}
              duration={500}
              to="mySkills"
              className="navbar--content"
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              onClick={closeMenu}
              activeClass="navbar--active-content"
              spy
              smooth
              offset={-80}
              duration={500}
              to="testimonial"
              className="navbar--content"
            >
              Qualifications
            </Link>
          </li>
           {/* Mobile-only CTA inside menu */}
          <li className="navbar__mobile-cta">
            <Link
              onClick={closeMenu}
              spy
              smooth
              offset={-80}
              duration={500}
              to="Contact"
              className="btn btn-outline-primary"
            >
              Contact Me
            </Link>
          </li>
        </ul>
      </div>

      {/* Desktop CTA */}
      <Link
        onClick={closeMenu}
        spy
        smooth
        offset={-80}
        duration={500}
        to="Contact" 
      >       
      </Link>

     
    </nav>
  );
}

export default Navbar;

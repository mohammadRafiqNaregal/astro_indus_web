import * as React from "react";
import { Link } from "gatsby";
import "./styles.scss";

// data
const links = [
  {
    text: "Explore",
    url: "/explore?param1=test",
  },
  {
    text: "Trends",
    url: "/trends",
  },
  {
    text: "Insights",
    url: "/insights",
  },
  // {
  //   text: "Events",
  //   url: "/events",
  // },
];

const HeaderComponent = () => {
  console.log("HeaderComponent");
  const onPropsFromLink = (e) => {
    console.log("onPropsFromLink", e);
  };

  return (
    <nav className="navHeaderStyles">
      <div className="navHeaderStyles__wrapper">
        <h1 className="navTitle"><Link className={"home"} to="/">Pulse</Link></h1>
        <ul id="desktopMenu" className="navLinks">
          {links.map((link) => (
            <li className="navLinks__item">
              <Link
                className={`linkStyle`}
                to={`${link.url}`}
                activeClassName={"activeHeader"}
                partiallyActive={true}
                state={{ alpha: true }}
                getProps={onPropsFromLink}
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
        <div id="menuToggle">
          <input type="checkbox" />

          {/* For mobile hamburger icon */}
          <span></span>
          <span></span>
          <span></span>

          <div id="menu">
            <ul className="navLinks">
              {links.map((link) => (
                <li className="navLinks__item">
                  <a className="linkStyle" href={`${link.url}`}>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default HeaderComponent;

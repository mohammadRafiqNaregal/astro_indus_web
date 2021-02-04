import * as React from "react"
import "./styles.scss";

// data
const links = [
  {
    text: "Contact",
    url: "https://www.gatsbyjs.com/docs/tutorial/",
  },
  {
    text: "Request API",
    url: "https://www.gatsbyjs.com/docs/how-to/",
  },
]

// markup
const FooterComponent = () => {
  return (
    <div className="navFooterStyles">
    <div className="navFooterStyles__wrapper">
      <h2 className="navFooterTitle">PhonePe Pulse</h2>
      <ul className="navFooterLinks">
      {links.map(link => (
        <li className="navFooterLinks__item">
          <a
            className="linkFooterStyle"
            href={`${link.url}`}
          >
            {link.text}
          </a>
        </li>
      ))}
      </ul>
    </div>
    </div>
  )
}

export default FooterComponent

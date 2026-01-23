import "./Footer.css"

import { FaLinkedinIn,FaFacebookF,FaInstagram } from "react-icons/fa";
const Footer = () => {
  const curDate = new Date();
  return (
    <div className="FooterContainer">
       <div className="topline-footer">
        <h4 className="copywrite">@{curDate.getFullYear().toString()} <span className="highlighted">Move.net</span></h4>

        <div className="socials-footer">
          <button className="icons-footer">
<FaFacebookF ></FaFacebookF>
          </button>
          <button className="icons-footer">
          <FaInstagram></FaInstagram>
          </button>
          <button className="icons-footer">
          <FaLinkedinIn></FaLinkedinIn>
          </button>
        </div>
       </div>

    </div>
  )
}

export default Footer
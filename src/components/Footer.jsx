import insta1 from "../assets/instagram-1.jpg";
import insta2 from "../assets/instagram-2.jpg";
import insta3 from "../assets/instagram-3.jpg";
import insta4 from "../assets/instagram-4.jpg";
import insta5 from "../assets/instagram-5.jpg";
import insta6 from "../assets/instagram-6.jpg";

function Footer() {
  return (
    <>
      <footer className="section__container footer__container">
        <div className="footer__col">
          <h4>CONTACT INFO</h4>
          <p>
            <span>
              <i className="ri-map-pin-2-fill"></i>
            </span>
            Tehran
          </p>
          <p>
            <span>
              <i className="ri-mail-fill"></i>
            </span>
            aligoodarzi550@gmail.com
          </p>
          <p>
            <span>
              <i className="ri-phone-fill"></i>
            </span>
            (+98) 09217942101
          </p>
        </div>
        <div className="footer__col">
          <h4>COMPANY</h4>
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Work With Us</a>
          <a href="#">Our Blog</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
        <div className="footer__col">
          <h4>USEFUL LINK</h4>
          <a href="#">Help</a>
          <a href="#">Track My Order</a>
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Dresses</a>
        </div>
        <div className="footer__col">
          <h4>INSTAGRAM</h4>
          <div className="instagram__grid">
            <img src={insta1} alt="instagram" />
            <img src={insta2} alt="instagram" />
            <img src={insta3} alt="instagram" />
            <img src={insta4} alt="instagram" />
            <img src={insta5} alt="instagram" />
            <img src={insta6} alt="instagram" />
          </div>
        </div>
      </footer>
      <div className="footer__bar">
        Copyright © 2025 Web Design Mastery. All rights reserved.
      </div>
    </>
  );
}

export default Footer;

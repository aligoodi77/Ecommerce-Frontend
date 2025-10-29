import { Link } from "react-router-dom";

import bannerImg from '../../assets/header.png'

function Banner() {
  return (
    <div className="section__container header__container">
        <div className="header__content z-30">
            <h4 className="uppercase">UP TO 20% Discount on</h4>
            <h1>Girl&apos;s Fashion</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod ad tempore facere porro quibusdam tenetur sit est iste quo, beatae impedit consequatur maiores provident. Ipsa quae ducimus facilis omnis modi.</p>
            <button className="btn"><Link to='/shop'>EXPLORE NOW</Link></button>
        </div>

        <div className="header__image">
            <img alt="banner Image" src={bannerImg} />
        </div>
    </div>
  );
}

export default Banner;
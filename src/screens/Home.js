import React from 'react'
import style from "./home.module.css"
import video from "../images/home_video.mp4"
import image from "../images/card1.jpg"
import image2 from "../images/card2.jpg"
import image3 from "../images/card3.png"
import image4 from "../images/card4.png"
import {Link} from "react-router-dom"
let path = process.env.REACT_APP_PREMIUM_URL_LOCAL;  // 
const Home = () => {
  return (
   <div>
  <video id={style.videoBackground} autoPlay loop muted>
    <source src={video} type="video/mp4" />
  </video>
  
  <div className={style.animatedText}>                                       { /* video text */ }
    <p>When the skies shift, so do your decisions.<br />
      AgroWeather guides you, whether to shield your fields <br />
      or let nature work its magic.
    </p>
  </div>

  <div className={style.featureBoxes}>            

    <a href="/Weather"class={style.textStyle}>  <div className={style.featureBox}>           {/*weather box*/}
      <bold>  <h2>WEATHER</h2></bold><br></br>
        <p >Get in sync with nature's rhythms using AgroWeather's weather section</p>
        <ul className={style.featureBullets}>
          <li>- Accurate weather forecasts for your location</li>
          <li>- Real-time updates on temperature and precipitation</li>
          <li>- Customizable alerts for changing weather conditions</li>
        </ul>
      </div>
    </a>

    <a href="/Info">
      <div className={style.featureBox}>                                           {/*crop info box*/}
        <h2>AGRO-INFO</h2><br></br>
        <p> Explore interactive map, and expert tips & techniques tailored to empower farmers.</p>
        <ul className={style.featureBullets2}>
          <li>- Discover district-wise major crops with our interactive Map</li>
          <li>- Explore Farmer-Friendly Government Schemes & modern equipments</li>
          <li>- Optimize your farming strategy with tips & techniques</li>
        </ul>
      </div>
    </a>

  </div>

  <div className={style.premiumSection}>                                                {/*Premium section*/}
    <h2 className={style.premiumHeading}>Elevate your agricultural experience with our premium subscription</h2>
  </div>
  
  <div className={style.cardSection}>                                                   {/* premium cards*/}

  <div className={style.cardContainer}  onClick={() => window.location.replace(path, { replace: true })}>
    <div className={style.card}>
      <img src={image} alt="Card 1" width="300" height="195" />
    </div>
    <p className={style.cardName}>WEATHER PREMIUM</p>
  </div>

  <div className={style.cardContainer}onClick={() => window.location.replace(path, { replace: true })}>
    <div className={style.card}>
      <img src={image2} alt="Card 2" width="300" height="195" />
    </div>
    <p className={style.cardName}>CROP PREMIUM</p>
  </div>

  <div className={style.cardContainer}  onClick={() => window.location.replace(path, { replace: true })}>
    <div className={style.card}>
      <img src={image3} alt="Card 3" width="300" height="195" />
    </div>
    <p className={style.cardName}>TECH PREMIUM</p>
  </div>

  <div className={style.cardContainer}  onClick={() => window.location.replace(path, { replace: true })}>
    <div className={style.card}>
      <img src={image4} alt="Card 4" width="300" height="192" />
    </div>
    <p className={style.cardName}>AGRO GOLD</p>
  </div>

</div>


</div>

  )
}

export default Home
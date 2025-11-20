import React from 'react';
import styles from './about.module.css';
import a1 from '../images/a1.jpg';
import a2 from '../images/a2.jpg';
import a3 from '../images/a3.jpg';
import a4 from '../images/a4.jpg';
import a5 from '../images/a5.png';





const About = () => {
  return (
    <div className={styles.about}>
    <div className={styles.ahead}>
    {/* <img src="Logo1.jpg" alt="Logo" />     */}
    <h2> YieldWise   </h2><br></br><br></br>
    <div className={styles.aa}>
    <a> Your favorite Weather & Agriculture guidance website</a></div>
    <img src={a1} alt="a1" className={styles.aimage} />   
    </div>
    
    <div className={styles.content}>
    <img src={a3} alt='a3'></img>
    <p>
        <span className={styles.textWithShadow}>
            Welcome to AgroWeather, your ultimate destination for all things agriculture-related. We understand that farming is more than just a livelihood; it's a way of life. At AgroWeather, we are committed to supporting farmers and agriculture enthusiasts like you with the knowledge, tools, and insights needed to succeed in this vital industry.Our mission is clear: to empower farmers and agriculture professionals by providing accurate and actionable information. We are dedicated to making a positive impact on agriculture worldwide
        </span>
    </p>
    </div>
    <div className={styles.content2}>
    <p>
        <span className={styles.shadow2}>
        At AgroWeather, we understand the vital role weather plays in agriculture. Our dedicated weather page provides real-time updates and forecasts tailored to your farming region. It's your essential resource for making informed decisions about planting, harvesting, and protecting your crops effectively. With AgroWeather, you can stay ahead of changing weather conditions and optimize your farming practices for a successful harvest season.
        </span>
    </p>
    <img src={a2} alt='a2'></img>
    </div>
    <div className={styles.content3}>
    <img src={a4} alt='a4'></img>
    <p>
        <span className={styles.shadow3}>
        Our Agriculture Page is the core of AgroWeather's mission to assist farmers and agriculture enthusiasts across Maharashtra. This dedicated section is a treasure trove of resources, including government scheme links, modern equipment insights, and an interactive district map showcasing major crops and season-wise farming tips. It's our way of providing you with essential knowledge and tools to excel in the diverse agricultural landscape of Maharashtra.
        </span>
    </p>
    </div>
    <div className={styles.content4}>
    <p>
        <span className={styles.shadow4}>
        Our Premium Page is designed to cater to the unique needs of farmers and agriculture enthusiasts in Maharashtra. It offers a variety of premium services, including Crop Premium, Weather Premium, Tech Premium, and Agro Gold Premium. These premium services are crafted to provide you with exclusive access to valuable information, advanced tools, and specialized insights, enhancing your ability to make informed decisions and optimize your agricultural practices.
        </span>
    </p>
    <img src={a5} alt='a2'></img>
    </div>
    <div className={styles.bye}>
        <h2>Explore AgroWeather today</h2>
        <p>We invite you to explore the wealth of information and services available on AgroWeather. Whether you're a seasoned farmer or just beginning your agricultural journey, there's something here for everyone. Join us and harness the power of knowledge and technology to cultivate success in farming.
        <br></br>
        <br></br>
       Thank you for choosing AgroWeather as your trusted partner in agriculture and weather guidance.
       </p>
</div><br></br>
    

</div>



  )
}

export default About
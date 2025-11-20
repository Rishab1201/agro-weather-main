import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'; 
import styles from './district.module.css';


const Ahmednagar = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isContentOpen, setIsContentOpen] = useState(false);
  const contentRef = useRef(null);

  localStorage.setItem("loc","ahmednagar")

  const options = [
    {
      name: 'Spring<br>Mar - May',
      heading: 'SPRING SEASON',
      content: `
        <div class="points">
          <div ><strong>Getting Ready:</strong> Test and improve your soil by adding things like compost.</div>
          <div ><strong>Choosing Crops:</strong> Pick crops that like warm weather, like tomatoes, cucumbers, and okra.</div>
          <div><strong>Starting Early:</strong> Begin growing seeds indoors before planting them outside. This helps them grow better.</div>
          <div ><strong>Removing Weeds:</strong> Get rid of unwanted plants early so they don't compete with your crops.</div>
        </div>
      `,
    },
    {
      name: 'Summer<br>June - Aug',
      heading: 'SUMMER SEASON',
      content:  `
      <div class="points">
      <div><strong>Watering Right:</strong> When it's hot, give your plants enough water using methods like drip irrigation.</div>
      <div><strong>Staying Cool:</strong> Use nets or covers to protect plants from too much sun and heat.</div>
      <div><strong>Giving Food:</strong> Use the right plant food based on what your plants need.</div>
      <div><strong>Switching Crops:</strong> Change what you plant to avoid sickness and bugs.</div>
    </div>
    `,
    },
    {
      name: 'Rainy<br>June - Sep',
      heading: 'RAINY SEASON',
      content: ` <div class="points">
      <div><strong>Keeping Dry:</strong> Make sure water can drain away to avoid too much water around plants.</div>
      <div><strong>Picking Crops:</strong> Choose plants that can handle a lot of water, like rice and leafy greens.</div>
      <div><strong>Staying Healthy:</strong> Watch out for plant sicknesses, especially during rainy times. Use special plants that don't get sick easily.</div>
      <div><strong>Saving Water:</strong> Collect rainwater for when it's dry to save water.</div>
    </div>`,
    },
    {
      name: 'Autumn<br>Sep - Nov',
      heading: 'AUTUMN SEASON',
      content: `
      <div class="points">
    <div><strong>Protecting Soil:</strong> After summer, plant special crops to cover the soil and keep it healthy.</div>
    <div><strong>Covering Soil:</strong> Put something over the soil to keep it from washing away and to keep it moist.</div>
    <div><strong>Thinking of Winter:</strong> Start planting winter crops like cauliflower and spinach.</div>
  </div>
     `,
    },
    {
      name: 'Winter<br>Dec - Feb',
      heading: 'WINTER SEASON',
      content: `
      <div class="points">
    <div><strong>Warm Homes:</strong> Keep winter crops warm by covering them with cloth on chilly nights.</div>
    <div><strong>Less Water:</strong> Give plants less water in the winter because they don't need as much.</div>
    <div><strong>Using Houses:</strong> If you have special plant houses, use them to grow sensitive plants even when it's cold.</div>
    <div><strong>Keeping Soil Good:</strong> Keep an eye on your soil and add things to help it stay healthy.</div>
  </div>`,
    },
  ];
  
  const showContent = (option) => {
    setSelectedOption(option);
    setIsContentOpen(true);
  };

  const closeContent = () => {
    setSelectedOption(null);
    setIsContentOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (contentRef.current && !contentRef.current.contains(event.target)) {
        closeContent();
      }
    };

    if (isContentOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isContentOpen]);

  
  return (
    <div className={styles.district}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h3>SEASON-WISE FARMING TIPS</h3>
        </div>
        <div className={styles.options}>
          {options.map((option, index) => (
            <div
              key={index}
              className={styles.option}
              onClick={() => showContent(index + 1)}
              dangerouslySetInnerHTML={{ __html: option.name }} 
            ></div>
          ))}
        </div>
        <div className={styles.contentBox} ref={contentRef}>
          {isContentOpen && selectedOption !== null && (
            <div className={styles.content}>
            <h2>{options[selectedOption - 1].heading}</h2>
            <div
              className={styles.pointLine}
              dangerouslySetInnerHTML={{ __html: options[selectedOption - 1].content }}
            />
          </div>
          )}
        </div>
      </div>
    <div>
      <h1 className={styles.districtHeading}>AHMEDNAGAR </h1>
      <p className={styles.sub}>- Diverse Agricultural Hub</p>
    </div>
    <h2 className={styles.sectionHeading}>CROPS</h2>

{/* Boxes for Crop */}
<div className={styles.cropBoxes}>
  <div className={styles.cropBox}>
    <h3>Major Crops</h3>
    <ul>
      <li>Soybean</li>
      <li>Sorghum (Jowar)</li>
      <li>Pearl Millet (Bajra)</li>
      <li>Cotton</li>
      <li>Green Gram (Moong)</li>
      <li>Black Gram (Urad)</li>
      <li>Groundnut (Peanut)</li>
      <li>Sesame (Til)</li>
      <li>Sunflower</li>
      <li>Turmeric</li>
    </ul>
  </div>

  <div className={styles.cropBox}>
    <h3>Field Crops</h3>
    <ul>
      <li>Soybean</li>
      <li>Sorghum (Jowar)</li>
      <li>Pearl Millet (Bajra)</li>
      <li>Cotton</li>
      <li>Groundnut (Peanut)</li>
      <li>Green Gram (Moong)</li>
      <li>Black Gram (Urad)</li>
      <li>Pigeon Pea (Tur)</li>
      <li>Sugarcane</li>
      <li>Sunflower</li>
    </ul>
  </div>

  <div className={styles.cropBox}>
    <h3>Vegetables</h3>
    <ul>
      <li>Tomato</li>
      <li>Onion</li>
      <li>Okra (Ladyfinger)</li>
      <li>French Beans</li>
      <li>Bitter Gourd (Karela)</li>
      <li>Bottle Gourd (Lauki)</li>
      <li>Cucumber</li>
      <li>Brinjal (Eggplant)</li>
      <li>Pumpkin</li>
      <li>Cluster Beans (Gavar)</li>
    </ul>
  </div>

  <div className={styles.cropBox}>
    <h3>Fruits</h3>
    <ul>
      <li>Grapes</li>
      <li>Pomegranate</li>
      <li>Mango</li>
      <li>Banana</li>
      <li>Guava</li>
      <li>Papaya</li>
      <li>Citrus (Oranges,Lime)</li>
      <li>Sapota (Chikoo)</li>
      <li>Custard Apple</li>
      <li>Berries</li>
    </ul>
  </div>

    </div>
     
      <div className={styles.checkWeatherContainer}>
        <Link to="/weather" state={{cityName:"ahmednager"}} className={styles.checkWeatherButton}>
          Check Weather 
        </Link>

      </div>
    </div>
  );
}

export default Ahmednagar;
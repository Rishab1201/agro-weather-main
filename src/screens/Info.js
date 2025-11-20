import React, { useState, useEffect, useRef } from 'react';
import styles from './Info.module.css';
import images from '../images/map.png';
import { useNavigate } from 'react-router-dom';
import Nandurbar from './Nandurbar';
import Dhule from './Dhule';
import Jalgaon from './Jalgaon';
import Nashik from './nashik';
import Jalna from './jalna';
import Nagpur from './nagpur';
import Raigad from './raigad';
import Sindhudurg from './sindhudurg';
import Aurangabad from './aurangabad';
import Yavatmal from './yavatmal';
import Gadchiroli from './gadchiroli';
import Osmanabad from './osmanabad';
import Ratnagiri from './ratnagiri';
import Thane from './thane';
import Buldhana from './buldhana';
import Sangli from './sangli';
import Latur from './latur';
import Gondia from './gondia';
import Amravati from './amravati';
import Chandrapur from './chandrapur';
import Nanded from './nanded';
import Solapur from './solapur';
import Palghar from './palghar';
import Ahmednagar from './ahmednagar';
import Satara from './satara';
import Akola from './akola';
import Parbhani from './parbhani';
import Wardha from './wardha';
import Bhandara from './bhandara';
import Pune from './pune';
import Kolhapur from './kolhapur';
import Beed from './beed';
import Hingoli from './hingoli';
import Washim from './washim';


const Info = () => {
  const [isSchemeDropdownOpen, setIsSchemeDropdownOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isLoading, setIsLoading] = useState(true);  // Loader visibility
  const schemeDropdownRef = useRef(null);


  const schemes = [
    {
      name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
      link: 'https://pmkisan.gov.in/'

    },
    {
      name: 'Rashtriya Krishi Vikas Yojana (RKVY)',
      link: 'https://rkvy.nic.in/'

    },
    {
      name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      link: 'https://pmfby.gov.in/'
    },
    {
      name: 'Kisan Credit Card (KCC)',
      link: 'https://sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card'
    },
    {
      name: 'National Agriculture Market (eNAM)',
      link: 'https://www.enam.gov.in/web/'
    },
    {
      name: 'Soil Health Card Scheme',
      link: 'https://soilhealth.dac.gov.in/'
    },
    {
      name: 'MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act)',
      link: 'https://nrega.nic.in/MGNREGA_new/Nrega_home.aspx'
    },
    {
      name: 'Pradhan Mantri Krishi Sinchai Yojana (PMKSY)',
      link: 'https://pmksy.gov.in/'
    },
    {
      name: 'National Food Security Mission (NFSM)',
      link: 'https://www.nfsm.gov.in/'
    },
    {
      name: 'Pradhan Mantri Kisan Maan Dhan Yojana (PM-KMY)',
      link: 'https://maandhan.in/'
    },
  ];


  const equipmentList = [
    {
      name: 'Automated Planters',
      link: 'https://www.amazon.com/s?k=automated+planters',
    },
    {
      name: 'Soil Moisture Sensors',
      link: 'https://www.amazon.com/s?k=soil+moisture+sensors',
    },
    {
      name: 'Smart Sprinkler Systems',
      link: 'https://www.amazon.com/s?k=smart+sprinkler+systems',
    },
    {
      name: 'Digital Weather Stations',
      link: 'https://www.amazon.com/s?k=digital+weather+stations',
    },
    {
      name: 'Electric Pruning Shears',
      link: 'https://www.amazon.com/s?k=electric+pruning+shears',
    },
    {
      name: 'Portable Grain Moisture Testers',
      link: 'https://www.amazon.com/s?k=portable+grain+moisture+testers',
    },
    {
      name: 'Electric Fence Energizers',
      link: 'https://www.amazon.com/s?k=electric+fence+energizers',
    },
    {
      name: 'Automatic Feeders',
      link: 'https://www.amazon.com/s?k=automatic+feeders+livestock',
    },
    {
      name: 'Solar-Powered Water Pumps',
      link: 'https://www.amazon.com/s?k=solar+powered+water+pumps',
    },
    {
      name: 'Portable Livestock Waterers',
      link: 'https://www.amazon.com/s?k=portable+livestock+waterers',
    },
    {
      name: 'Garden Bed Tiller/Cultivator',
      link: 'https://www.amazon.com/s?k=garden+bed+tiller+cultivator',
    },
    {
      name: 'Battery-Powered Chainsaws',
      link: 'https://www.amazon.com/s?k=battery+powered+chainsaws',
    },
    {
      name: 'Electric Leaf Blowers',
      link: 'https://www.amazon.com/s?k=electric+leaf+blowers',
    },
    {
      name: 'Automatic Insect Traps',
      link: 'https://www.amazon.com/s?k=automatic+insect+traps',
    },
    {
      name: 'Wireless Livestock Monitoring Systems',
      link: 'https://www.amazon.com/s?k=wireless+livestock+monitoring+systems',
    },

    {
      name: 'Crop Sprayers',
      link: 'https://www.amazon.com/s?k=crop+sprayers',
    },
    {
      name: 'Tractors',
      link: 'https://www.amazon.com/s?k=tractors+farm',
    },
    {
      name: 'Harvesters',
      link: 'https://www.amazon.com/s?k=harvesters+farm',
    },
    {
      name: 'Fertilizer Spreaders',
      link: 'https://www.amazon.com/s?k=fertilizer+spreaders',
    },
    {
      name: 'Plows',
      link: 'https://www.amazon.com/s?k=plows+farm',
    },
    {
      name: 'Cultivators',
      link: 'https://www.amazon.com/s?k=cultivators+farm',
    },
    {
      name: 'Seeders',
      link: 'https://www.amazon.com/s?k=seeders+farm',
    },
    {
      name: 'Weeders',
      link: 'https://www.amazon.com/s?k=weeders+farm',
    },
    {
      name: 'Grain Dryers',
      link: 'https://www.amazon.com/s?k=grain+dryers',
    },
    {
      name: 'Livestock Scales',
      link: 'https://www.amazon.com/s?k=livestock+scales',
    },
    {
      name: 'Milking Machines',
      link: 'https://www.amazon.com/s?k=milking+machines',
    },
    {
      name: 'Greenhouse Equipment',
      link: 'https://www.amazon.com/s?k=greenhouse+equipment',
    },
    {
      name: 'Hay Balers',
      link: 'https://www.amazon.com/s?k=hay+balers+farm',
    },
    {
      name: 'Seed Drills',
      link: 'https://www.amazon.com/s?k=seed+drills+farm',
    },
    {
      name: 'Agricultural Drones',
      link: 'https://www.amazon.com/s?k=agricultural+drones',
    },
    {
      name: 'Smart Agriculture Software',
      link: 'https://www.amazon.com/s?k=smart+agriculture+software',
    },
    {
      name: 'Livestock Tracking Collars',
      link: 'https://www.amazon.com/s?k=livestock+tracking+collars',
    },
    {
      name: 'Vertical Farming Systems',
      link: 'https://www.amazon.com/s?k=vertical+farming+systems',
    },
    {
      name: 'Aquaponics Kits',
      link: 'https://www.amazon.com/s?k=aquaponics+kits',
    },
  ];



  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const locationCoordinates = [
    { x: 500, y: 73, name: 'Nandurbar', link: '/Nandurbar' },
    { x: 550, y: 130, name: 'Dhule', link: '/Dhule' },
    { x: 640, y: 170, name: 'Jalgaon', link: '/Jalgaon' },
    { x: 480, y: 220, name: 'nashik', link: '/nashik' },
    { x: 667, y: 262, name: 'jalna', link: '/jalna' },
    { x: 1028, y: 150, name: 'nagpur', link: '/nagpur' },
    { x: 371, y: 424, name: 'raigad', link: '/raigad' },
    { x: 430, y: 651, name: 'sindhudurg', link: '/sindhudurg' },
    { x: 600, y: 275, name: 'aurangabad', link: '/aurangabad' },
    { x: 920, y: 226, name: 'yavatmal', link: '/yavatmal' },
    { x: 1155, y: 250, name: 'gadchiroli', link: '/gadchiroli' },
    { x: 679, y: 406, name: 'osmanabad', link: '/osmanabad' },
    { x: 410, y: 530, name: 'ratnagiri', link: '/ratnagiri' },
    { x: 394, y: 310, name: 'thane', link: '/thane' },
    { x: 733, y: 193, name: 'buldhana', link: '/buldhana' },
    { x: 530, y: 550, name: 'sangli', link: '/sangli' },
    { x: 752, y: 430, name: 'latur', link: '/latur' },
    { x: 1145, y: 110, name: 'gondia', link: '/gondia' },
    { x: 840, y: 132, name: 'amravati', link: '/amravati' },
    { x: 1070, y: 250, name: 'chandrapur', link: '/chandrapur' },
    { x: 850, y: 380, name: 'nanded', link: '/nanded' },
    { x: 630, y: 476, name: 'solapur', link: '/solapur' },
    { x: 357, y: 265, name: 'palghar', link: '/palghar' },
    { x: 540, y: 350, name: 'ahmednagar', link: '/ahmednagar' },
    { x: 515, y: 490, name: 'satara', link: '/satara' },
    { x: 795, y: 160, name: 'akola', link: '/akola' },
    { x: 744, y: 305, name: 'parbhani', link: '/parbhani' },
    { x: 966, y: 160, name: 'wardha', link: '/wardha' },
    { x: 1105, y: 154, name: 'bhandara', link: '/bhandara' },
    { x: 460, y: 420, name: 'pune', link: '/pune' },
    { x: 667, y: 350, name: 'beed', link: '/beed' },
    { x: 820, y: 310, name: 'hingoli', link: '/hingoli' },
    { x: 820, y: 230, name: 'washim', link: '/washim' },
    { x: 490, y: 640, name: 'kolhapur', link: '/kolhapur' },


  ];

  const handleDropdownHeaderClick = () => {
    setIsSchemeDropdownOpen(!isSchemeDropdownOpen);
  };

  const handleSchemeSelect = (scheme) => {
    if (scheme.link) {
      window.open(scheme.link, '_blank');
      setIsSchemeDropdownOpen(false);
    }
  };


  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const navigate = useNavigate();

  const handleSymbolClick = (name, link) => {
    setSelectedSymbol((prevSymbol) => (prevSymbol === name ? null : name));
  };

  const handleNameClick = (link) => {
    if (link) {
      navigate(link);
    }
  };



  const handleClickOutside = (event) => {
    if (!event.target.closest(`.${styles.locationSymbolsContainer}`)) {
      setSelectedSymbol(null);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    // Simulate a delay to hide the loader after 2 seconds (you can replace this with your actual data fetching logic)
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Clear the timeout if the component is unmounted or the data is fetched before the timeout
    return () => clearTimeout(delay);
  }, []);




  const [isEquipmentDropdownOpen, setIsEquipmentDropdownOpen] = useState(false);

  const handleEquipmentDropdownClick = () => {
    setIsEquipmentDropdownOpen(!isEquipmentDropdownOpen);
  };

  const handleEquipmentSelect = (equipment) => {
    if (equipment.link) {
      window.open(equipment.link, '_blank');
      setIsEquipmentDropdownOpen(false);
    }
  };



  return (
    <div>
      {isLoading ? <div className={styles.loader}>Loading...</div> :
        <>
          <div className={styles.infoContainer}>
            <div className={styles.dropdownContainer}>
              <div className={styles.dropdownHeader} onClick={handleDropdownHeaderClick}>
                <span className={styles.selectedRegion}>Government schemes</span>
              </div>
              {isSchemeDropdownOpen && (
                <div className={styles.dropdownList}>
                  {schemes.map((scheme, index) => (
                    <div
                      key={index}
                      className={styles.dropdownItem}
                      onClick={() => handleSchemeSelect(scheme)}
                    >
                      <a href={scheme.link} target="_blank" rel="noopener noreferrer">
                        {scheme.name}
                      </a>
                    </div>
                  ))}
                </div>
              )}

            </div>

            <div className={styles.sdropdown}>
              <div className={styles.dropdownHeader} onClick={handleEquipmentDropdownClick}>
                <span className={styles.selectedRegion}>Modern Agriculture Equipments</span>
              </div>
              {isEquipmentDropdownOpen && (
                <div className={styles.dropdownList}>
                  {equipmentList.map((equipment, index) => (
                    <div
                      key={index}
                      className={styles.dropdownItem}
                      onClick={() => handleEquipmentSelect(equipment)}
                    >
                      <a href={equipment.link} target="_blank" rel="noopener noreferrer">
                        {equipment.name}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>


          </div>

          <h2 className={styles.mapHeading}>
            Unveil  Seasonal  Crops  and  Expert  Farming  Insights  via  Our  Interactive Map
          </h2>
          <div className={styles.mapSection}>
            <img src={images} alt="Map" className={styles.mapImage} />
            <div className={styles.locationSymbolsContainer}>
              {locationCoordinates.map(({ x, y, name, link }, index) => (
                <div
                  key={index}
                  className={`${styles.locationSymbol} ${selectedSymbol === name ? styles.selected : ''
                    }`}
                  style={{ top: y, left: x }}
                  onClick={() => handleSymbolClick(name, link)}
                >
                  {selectedSymbol === name && (
                    <div className={styles.symbolName} onClick={() => handleNameClick(link)}>
                      {name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>}
    </div>



  );
};

export default Info;







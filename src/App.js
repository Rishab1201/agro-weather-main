import { Routes, Route } from "react-router-dom";
import Weather from "./screens/Weather";
import React from 'react';
import Home from "./screens/Home";
import Info from "./screens/Info";
import About from "./screens/about";
import Subscriptions from "./subscription";
import Nandurbar from './screens/Nandurbar';
import Dhule from './screens/Dhule';
import Jalgaon from './screens/Jalgaon';
import Nashik from './screens/nashik';
import Jalna from './screens/jalna';
import Nagpur from './screens/nagpur';
import Raigad from './screens/raigad';
import Sindhudurg from './screens/sindhudurg';
import Aurangabad from './screens/aurangabad';
import Yavatmal from './screens/yavatmal';
import Gadchiroli from './screens/gadchiroli';
import Osmanabad from './screens/osmanabad';
import Ratnagiri from './screens/ratnagiri';
import Thane from './screens/thane';
import Buldhana from './screens/buldhana';
import Sangli from './screens/sangli';
import Latur from './screens/latur';
import Gondia from './screens/gondia';
import Amravati from './screens/amravati';
import Chandrapur from './screens/chandrapur';
import Nanded from './screens/nanded';
import Solapur from './screens/solapur';
import Palghar from './screens/palghar';
import Ahmednagar from './screens/ahmednagar';
import Satara from './screens/satara';
import Akola from './screens/akola';
import Parbhani from './screens/parbhani';
import Wardha from './screens/wardha';
import Bhandara from './screens/bhandara';
import Pune from './screens/pune';
import Kolhapur from './screens/kolhapur';
import Beed from './screens/beed';
import Hingoli from './screens/hingoli';
import Washim from './screens/washim';




function App() {
  return (  
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/info" element={<Info />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/subscription" element={<Subscriptions/>} />
        <Route path="/Dhule" element={<Dhule />} />
        <Route path="/Jalgaon" element={<Jalgaon />} />
        <Route path="/buldhana" element={<Buldhana />} />
        <Route path="/Nandurbar" element={<Nandurbar/>}/>
        <Route path="/nashik" element={<Nashik />} />
        <Route path="/jalna" element={<Jalna />} />
        <Route path="/nagpur" element={<Nagpur />} />
        <Route path="/raigad" element={<Raigad />} />
        <Route path="/sindhudurg" element={<Sindhudurg />} />
        <Route path="/aurangabad" element={<Aurangabad />} />
        <Route path="/yavatmal" element={<Yavatmal />} />
        <Route path="/gadchiroli" element={<Gadchiroli />} />
        <Route path="/osmanabad" element={<Osmanabad />} />   ++
        <Route path="/ratnagiri" element={<Ratnagiri />} />
        <Route path="/thane" element={<Thane />} />
        <Route path="/latur" element={<Latur />} />
        <Route path="/gondia" element={<Gondia />} />
        <Route path="/amravati" element={<Amravati />} />
        <Route path="/chandrapur" element={<Chandrapur />} />
        <Route path="/nanded" element={<Nanded />} />
        <Route path="/solapur" element={<Solapur />} />
        <Route path="/palghar" element={<Palghar />} />
        <Route path="/ahmednagar" element={<Ahmednagar />} />
        <Route path="/satara" element={<Satara />} />
        <Route path="/akola" element={<Akola />} />
        <Route path="/parbhani" element={<Parbhani />} />
        <Route path="/wardha" element={<Wardha />} />
        <Route path="/bhandara" element={<Bhandara />} />
        <Route path="/pune" element={<Pune />} />
        <Route path="/kolhapur" element={<Kolhapur />} />
        <Route path="/beed" element={<Beed />} />
        <Route path="/hingoli" element={<Hingoli />} />
        <Route path="/washim" element={<Washim />} />
       
      </Routes>
    </div>
  );
}

export default App
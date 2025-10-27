import React from 'react'
import Navbar from './components/Navbar';
import FirstSection from './components/FirstSection';
import SecondSecction from './components/SecondSection';

import egg from "./assets/egg.svg";
import cup from "./assets/cup.svg"
import cherry from"./assets/cherry.svg";
import tangerine from "./assets/tangerine.svg"


const App = () => {
  return (
    <>
    <Navbar/>
    <FirstSection/>
    <SecondSecction
      title= "Transform your brand"
      text= "We are a full-service agency specializing in helping brands grow fast. Engage your clients through compelling visuals."
      img={egg}
    />

    <SecondSecction
        title="Stand out to the right audience"
        text="Using a collaborative formula of designers, researchers, and copywriters, we’ll build and extend your brand in digital places."
        img={cup}
        reverse
    />
    
    <div className="bottomItems">
      <div className="bottomItem">
        <img src={cherry} alt="cherriesImg" />
        <h3>Graphic Design</h3>
      </div>
      <div className="bottomItem">
        <img src={tangerine} alt="tengerine" />
      </div>
    </div>
    
    </>
  )
}

export default App
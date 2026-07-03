
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOption from './components/PricingOptions/PricingOptions';
import ResultChart from './components/ResultChart/ResultChart';
import axios from 'axios';
import MarkChart from './components/MarksChart/MarkChart';


const pricingPromise = fetch('pricingData.json').then(res => res.json());
const markPromise = axios.get('markData.json');
function App() {
  

  return (
    <>
      

  <header>
    <NavBar></NavBar>
          {/* <DaisyNav></DaisyNav> */}
  </header>
    <main>
      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>
} >
        <PricingOption pricingPromise= {pricingPromise} ></PricingOption>
      </Suspense>

      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
      <MarkChart markPromise ={markPromise}></MarkChart>

      </Suspense>
      <ResultChart></ResultChart>
      
    </main>
          

      








    </>
  )
}

export default App

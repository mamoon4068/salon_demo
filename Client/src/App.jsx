import { Navigate, Route, Routes } from 'react-router-dom'
import Booking from "./papes/Booking";
import SmoothScroll from "./components/SmoothScrolling";
import TickerBar from './components/TickerBar'
import Navbar from './components/Navbar'
import Home from './papes/Home'
import Footer from './components/Footer'
import Experts from './papes/Experts'
import Gallery from './papes/Gallery'
import Membership from './papes/MemberShip'
import About from './papes/About'
import HairCutting from './services/HairCutting'
import HairColoring from './services/HairColoring'
import SkinFacial from './services/SkinFacial'
import MakeupBridal from './services/MakeupBridal'
import SpaWellness from './services/SpaWellness'
import ManicurePedicure from './services/ManicurePedicure'
const App = () => {
  const header = (
    <>
       <SmoothScroll />
      <TickerBar />
      <Navbar />
    </>
    
  )

  return (
    <>
      <Routes>
        <Route path="/" element={<Home header={header} />} />
        <Route path="/booking" element={<><Navbar showAppointmentButton={false} centerLinks /><Booking /></>} />

        <Route
          path="/experts"
          element={<>{header} <Experts /></>}/>
        <Route path="/gallery" element={<>{header}<Gallery asHero /></>} />
        <Route path="/membership" element={<>{header}<Membership /></>} />
        <Route path="/about" element={<>{header}<About /></>} />
        <Route path="/services/hair" element={<>{header}<HairCutting /></>} />
         <Route path="/services/hair-coloring" element={<>{header}<HairColoring /></>} />
         <Route path="/services/skinfacial" element={<>{header}<SkinFacial /></>} />
         <Route path="/services/makeupbridal" element={<>{header}<MakeupBridal /></>} />
         <Route path="/services/spawellness" element={<>{header}<SpaWellness /></>} />
         <Route path="/services/manicurepedicure" element={<>{header}<ManicurePedicure /></>} />
        {/* <Route path="/services/HairCutting" element={<Navigate to="/services/hair" replace />} /> */}

      </Routes>
      <div className="relative">
        <Footer />
      </div>
    </>
  )
}

export default App

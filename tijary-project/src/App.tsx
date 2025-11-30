import { Routes, Route } from "react-router-dom";
import './App.css'
import Layout from "./Layout/Layout";
import Home from './Pages/Home';
import Activities from "./Pages/Activities";
import About from "./Pages/About";
import Applications from "./Pages/Applications";
import SingleApp from "./Components/SingleApp";
import Features from "./Pages/Features";
import ContactUs from "./Pages/ContactUs";
import Distributors from "./Pages/Distributors";
import Team from "./Pages/Team";
import Partners from "./Pages/Partners";
import Support from "./Pages/Support";
import Packages from "./Pages/Packages";

function App() {

  return (
    <>
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/activities" element={<Activities/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/apps" element={<Applications/>}/>
        <Route path="/apps/:id" element={<SingleApp/>}/>
        <Route path="/features" element={<Features/>}/>
        <Route path="/contactus" element={<ContactUs/>}/>
        <Route path="/distributors" element={<Distributors/>}/>
        <Route path="/team" element={<Team/>}/>
        <Route path="/partners" element={<Partners/>}/>
        <Route path="/support" element={<Support/>}/>
        <Route path="Packages" element={<Packages/>}/>
      </Route>
    </Routes>
    </>
  )
}

export default App

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { useTheme } from './hooks/useTheme';
export default function App() {
 const {theme,toggleTheme}=useTheme(); const [showTop,setShowTop]=useState(false);
 useEffect(()=>{const handle=()=>setShowTop(window.scrollY>500);window.addEventListener('scroll',handle,{passive:true});return()=>window.removeEventListener('scroll',handle);},[]);
 return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar theme={theme} onToggleTheme={toggleTheme}/><main id="main-content"><Hero/><About/><Skills/><Projects/><Education/><Contact/></main><Footer/>{showTop&&<a className="floating-top" href="#home" aria-label="Back to top">↑</a>}</>;
}

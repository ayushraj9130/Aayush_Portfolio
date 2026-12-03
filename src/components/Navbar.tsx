import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'];
interface Props { theme: 'dark' | 'light'; onToggleTheme: () => void; }
export function Navbar({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="navbar"><a className="brand" href="#home" onClick={close}><span className="brand-mark">A.</span><span>Aayush<span className="brand-muted">.dev</span></span></a>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={close}>{link}</a>)}</nav>
    <div className="nav-actions"><button className="icon-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-button menu-button" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button></div>
  </header>;
}

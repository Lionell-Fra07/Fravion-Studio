import React, {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {ArrowUpRight, Menu, X, MessageCircle} from 'lucide-react';
import {contact} from '../data.js';

export function Header(){
  const [open,setOpen]=useState(false); const loc=useLocation();
  useEffect(()=>setOpen(false),[loc]);
  return <header className="site-header"><div className="header-inner">
    <Link to="/" className="brand" aria-label="Fravion home"><span className="brand-symbol"><i/><b/></span><span>fravion<span className="brand-period">.</span></span></Link>
    <button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'navigation is-open':'navigation'} aria-label="Main navigation">
      <NavLink to="/" end>Home</NavLink><NavLink to="/work">Our work</NavLink><NavLink to="/services">Services & pricing</NavLink><NavLink to="/contact" className="nav-cta">Start a project <ArrowUpRight size={15}/></NavLink>
    </nav>
  </div></header>
}

export function Footer(){return <footer className="footer"><div className="footer-top"><Link to="/" className="brand"><span className="brand-symbol"><i/><b/></span><span>fravion<span className="brand-period">.</span></span></Link><p>Thoughtful websites for<br/>businesses with ambition.</p><Link className="footer-cta" to="/contact">Let's talk <ArrowUpRight size={16}/></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Fravion Studio</span><span>Independent web development · Cape Town, ZA</span><div><Link to="/services">Services</Link><Link to="/work">Work</Link><a href={`mailto:${contact.email}`}>Email</a></div></div></footer>}
export function WhatsAppFloat(){return <a className="whatsapp-float" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Fravion on WhatsApp"><MessageCircle size={20}/><span>Chat with us</span></a>}
export function PageIntro({eyebrow,title,subtitle}){return <div className="page-intro reveal"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</div>}
export function SectionLabel({num,label}){return <span className="section-label"><span>{num}</span>{label}</span>}
export function CTASection({title="Have a project in mind?",copy="Tell us a little about your business and what you need. We'll take it from there.",button="Start a project"}){return <section className="closing-cta"><div className="cta-mark">F<span>.</span></div><span className="eyebrow">LET'S WORK TOGETHER</span><h2>{title}</h2><p>{copy}</p><Link to="/contact" className="button button-light">{button}<ArrowUpRight size={17}/></Link></section>}

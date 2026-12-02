import React,{useEffect} from 'react';
import {Routes,Route,useLocation,Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {Header,Footer,WhatsAppFloat} from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import {WorkPage,ProjectDetail} from './pages/Work.jsx';
import {projects} from './data.js';
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[pathname]);return null;}
const SITE='Fravion';
const pageMeta={
  '/':{title:'Fravion — Websites built to move your business forward',desc:'Fravion designs and develops modern websites for small businesses, startups and independent brands in Cape Town.'},
  '/work':{title:'Our work — '+SITE,desc:'Concept and demonstration projects exploring web design, layout and functionality.'},
  '/services':{title:'Services & pricing — '+SITE,desc:'Website packages from R1,500 for small businesses, startups and online stores in Cape Town. Final quotes depend on scope.'},
  '/contact':{title:'Start a project — '+SITE,desc:'Tell Fravion about your business and project. Enquire by WhatsApp, email or phone.'}
};
function PageMeta(){const {pathname}=useLocation();useEffect(()=>{const slug=pathname.startsWith('/work/')?pathname.split('/')[2]:null;const project=slug&&projects.find(p=>p.slug===slug);const meta=project?{title:project.name+' — '+SITE,desc:project.description}:pageMeta[pathname.replace(/\/$/,'')||'/']||{title:'Page not found — '+SITE,desc:pageMeta['/'].desc};document.title=meta.title;let tag=document.querySelector('meta[name="description"]');if(!tag){tag=document.createElement('meta');tag.name='description';document.head.appendChild(tag);}tag.content=meta.desc;},[pathname]);return null;}
function RevealOnScroll(){const {pathname}=useLocation();useEffect(()=>{const els=[...document.querySelectorAll('.reveal:not(.is-visible)')];if(!els.length)return;if(!('IntersectionObserver' in window)){els.forEach(el=>el.classList.add('is-visible'));return;}const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}}),{threshold:0.1});els.forEach(el=>io.observe(el));return()=>io.disconnect();},[pathname]);return null;}
function NotFound(){return <main className="not-found section-container"><span className="eyebrow">404 / NOT FOUND</span><h1>Looks like this<br/><span className="text-muted">page wandered off.</span></h1><Link to="/" className="button button-primary">Back home <ArrowUpRight size={16}/></Link></main>}
export default function App(){return <><ScrollTop/><PageMeta/><RevealOnScroll/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<WorkPage/>}/><Route path="/work/:slug" element={<ProjectDetail/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/><WhatsAppFloat/></>}

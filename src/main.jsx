import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight, Menu, X, Instagram, Linkedin, Mail, Phone, MoveUpRight, Plus, Sparkles } from "lucide-react";
import "./styles.css";

const projects = [
  { n:"01", title:"V Lumiere Salon", type:"Beauty · Digital experience", year:"2026", url:"https://vlumieresalon.vercel.app/", cls:"salon", label:"A softer kind of statement", desc:"A refined digital presence for a modern salon concept.", tags:["Brand-led website","Responsive design"] },
  { n:"02", title:"V Forma Interiors", type:"Interiors · Portfolio", year:"2026", url:"https://vformainteriors.vercel.app/", cls:"interiors", label:"Space to feel something", desc:"An editorial showcase built around form, material and atmosphere.", tags:["Editorial layout","Visual storytelling"] },
  { n:"03", title:"V Smile Lab Dental", type:"Healthcare · Website", year:"2026", url:"https://vsmilelabdental.vercel.app/", cls:"dental", label:"Care, made clear", desc:"A welcoming, approachable digital experience for a dental practice concept.", tags:["Service website","Conversion focused"] }
];

const reveal = { hidden:{opacity:0,y:32}, visible:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1]}} };
function usePageTop(){ const {pathname}=useLocation(); useEffect(()=>{window.scrollTo(0,0)},[pathname]); }

function Header(){
  const [open,setOpen]=useState(false);
  const {scrollY}=useScroll();
  const compact=useTransform(scrollY,[0,80],[0,1]);
  useEffect(()=>{document.body.style.overflow=open?"hidden":"";return()=>document.body.style.overflow=""},[open]);
  const close=()=>setOpen(false);
  return <>
    <header className="nav">
      <Link to="/" className="brand" onClick={close} aria-label="Veloce home">
        <span className="brand-mark">V<span>.</span></span><span className="brand-name">VELOCE<br/><small>WEB STUDIO</small></span>
      </Link>
      <nav className="desktop-nav">
        <a href="/#work">Selected work</a><a href="/#services">What we do</a><a href="/#studio">Studio</a>
        <a className="nav-contact" href="/#contact">Let’s talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-btn" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button>
    </header>
    <AnimatePresence>{open&&<motion.div className="mobile-menu" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
      <div className="mobile-links"><a href="/#work" onClick={close}>Selected work <span>01</span></a><a href="/#services" onClick={close}>What we do <span>02</span></a><a href="/#studio" onClick={close}>Studio <span>03</span></a><a href="/#contact" onClick={close}>Let’s talk <ArrowUpRight/></a></div>
      <p>Pune, India · Working everywhere</p>
    </motion.div>}</AnimatePresence>
  </>;
}

function Eyebrow({children}){return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>}
function SectionTitle({kicker,title,italic}){return <div className="section-title"><Eyebrow>{kicker}</Eyebrow><h2>{title} {italic&&<em>{italic}</em>}</h2></div>}

function Hero(){
  const {scrollY}=useScroll();
  const y=useTransform(scrollY,[0,700],[0,130]);
  const rotate=useTransform(scrollY,[0,700],[0,-5]);
  return <section className="hero">
    <div className="hero-topline"><span>Independent digital studio</span><span>Pune, IN <i>—</i> Available worldwide</span></div>
    <div className="hero-copy">
      <motion.div initial="hidden" animate="visible" variants={{visible:{transition:{staggerChildren:.12}}}}>
        <motion.p className="hero-kicker" variants={reveal}>We make the digital feel different.</motion.p>
        <motion.h1 variants={reveal}>Make room<br/>for <em>remarkable.</em></motion.h1>
        <motion.div className="hero-bottomline" variants={reveal}>
          <p>Distinctive websites and digital experiences<br/>for brands ready to move forward.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownIcon/></a>
        </motion.div>
      </motion.div>
    </div>
    <motion.div className="hero-art" style={{y,rotate}}>
      <div className="sun-disc"/>
      <div className="hill hill-back"/>
      <div className="hill hill-front"/>
      <div className="water"/>
      <div className="arch arch-one"><div/></div>
      <div className="arch arch-two"><div/></div>
      <div className="art-grain"/>
      <div className="art-caption"><span>01 / 05</span><span>A world of our own making</span></div>
    </motion.div>
    <div className="hero-foot"><span>Scroll to explore</span><span>Scroll a little. See a lot.</span></div>
  </section>;
}
function ArrowDownIcon(){return <span className="arrow-down">↓</span>}

function Marquee(){return <div className="marquee"><div className="marquee-track">{Array.from({length:4}).map((_,i)=><span key={i}>GOOD IDEAS, BEAUTIFULLY BUILT <b>✳</b> DIGITAL WITH INTENTION <b>✳</b></span>)}</div></div>}

function Work(){
  return <section className="work section-pad" id="work">
    <div className="work-heading"><SectionTitle kicker="A few things we've made" title="Selected" italic="work."/><p className="side-note">A growing collection of digital spaces.<br/>Made with curiosity and care.</p></div>
    <div className="project-list">{projects.map((p,i)=><motion.a href={p.url} target="_blank" rel="noreferrer" className="project" key={p.n} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} variants={reveal}>
      <div className={`project-visual ${p.cls}`}>
        <div className="project-shape"><span>{p.n}</span><strong>{p.label}</strong><i>↗</i></div>
        <div className="project-orbit orbit-a"/><div className="project-orbit orbit-b"/>
        <div className="project-stamp">{p.cls==="salon"?"V / L":p.cls==="interiors"?"V / F":"V / S"}</div>
      </div>
      <div className="project-meta"><div><span className="project-index">{p.n} / SELECTED PROJECT</span><h3>{p.title}</h3><p>{p.type}</p></div><div className="project-year">{p.year}<span><ArrowUpRight size={19}/></span></div></div>
    </motion.a>)}</div>
    <p className="work-disclaimer">Selected studio concepts and demonstrations. Project links open the live examples.</p>
  </section>;
}

function Manifesto(){
  return <section className="manifesto section-pad">
    <Eyebrow>A little about our point of view</Eyebrow>
    <motion.h2 initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}>The internet is full of websites. <em>We’re here to make the ones people remember.</em></motion.h2>
    <div className="manifesto-bottom"><span>Not louder. Just more considered.</span><p>We bring strategy, design and technology together to create useful, expressive digital experiences with a point of view.</p></div>
  </section>;
}

const services=[
  ["01","Digital experiences","Websites that turn first impressions into lasting connections."],
  ["02","E-commerce & booking","Thoughtful journeys that make taking the next step effortless."],
  ["03","Motion & interaction","A little movement, a lot more meaning. 2D, 3D and beyond."],
  ["04","SEO & performance","Fast, discoverable and built on a solid technical foundation."],
  ["05","Redesign & care","A sharper digital presence, with ongoing support when you need it."]
];
function Services(){
  return <section className="services section-pad" id="services">
    <div className="services-intro"><SectionTitle kicker="What we bring to the table" title="Small team." italic="Big picture."/><p>From the first sketch to the final interaction, we make every detail work harder.</p></div>
    <div className="service-list">{services.map(([n,t,d])=><div className="service-row" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight className="service-arrow"/></div>)}</div>
  </section>;
}

function Studio(){
  return <section className="studio section-pad" id="studio">
    <div className="studio-visual"><div className="studio-circle circle-one"/><div className="studio-circle circle-two"/><div className="studio-monogram">V<span>.</span></div><span className="studio-visual-note">Curiosity is our<br/>favourite tool.</span></div>
    <div className="studio-copy"><Eyebrow>Two minds. One studio.</Eyebrow><h2>Good work starts with <em>good people.</em></h2><p>We’re Dharmveer and Mayuresh Kamble — a two-person creative team building thoughtful websites and digital experiences from Pune, India.</p><p>We like clear thinking, considered design and technology that earns its place. We work closely, stay curious and care about the little things that make the whole thing feel right.</p><div className="founders"><div><b>Dharmveer Kamble</b><span>Design & digital direction</span></div><div><b>Mayuresh Kamble</b><span>Development & experience</span></div></div></div>
  </section>;
}

function Process(){
 const steps=[["01","Listen","Understand the people, the purpose and the opportunity."],["02","Shape","Find the story, direction and structure that make sense."],["03","Make","Design, build and bring the details to life."],["04","Refine","Test, polish and prepare for the real world."]];
 return <section className="process section-pad"><div className="process-head"><SectionTitle kicker="A thoughtful way of working" title="From first thought" italic="to launch."/></div><div className="process-grid">{steps.map(([n,t,d])=><div className="process-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>;
}

function Contact(){
 return <section className="contact section-pad" id="contact"><div className="contact-top"><Eyebrow>Have a good one in mind?</Eyebrow><span>LET’S MAKE IT REAL ↘</span></div><h2>Something good<br/>starts <em>here.</em></h2><a className="contact-email" href="mailto:velocewebstudio7@gmail.com">velocewebstudio7@gmail.com <ArrowUpRight/></a><div className="contact-actions"><a href="https://wa.me/919226544047" target="_blank" rel="noreferrer">Start a WhatsApp chat <ArrowUpRight size={17}/></a><a href="tel:+919226544047">+91 92265 44047 <ArrowUpRight size={17}/></a></div></section>;
}

function Footer(){
 return <footer className="footer"><div className="footer-main"><Link to="/" className="footer-logo">VELOCE<span>.</span></Link><p>Thoughtful digital experiences.<br/>Made in Pune. Made to move.</p><div className="footer-links"><div><span>EXPLORE</span><a href="/#work">Work</a><a href="/#services">Services</a><a href="/#studio">Studio</a></div><div><span>SAY HELLO</span><a href="mailto:velocewebstudio7@gmail.com">Email us</a><a href="https://wa.me/919226544047">WhatsApp</a><a href="tel:+919226544047">Call us</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Veloce Web Studio</span><span>Pune, Maharashtra, India</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div><a href="#top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Back to top ↑</a></div></footer>;
}

function Home(){return <><Hero/><Marquee/><Manifesto/><Work/><Services/><Studio/><Process/><Contact/></>}
function Legal({type}){return <main className="legal section-pad"><Eyebrow>Veloce Web Studio</Eyebrow><h1>{type==="privacy"?"Privacy policy":"Terms of use"}</h1><p className="legal-date">Last updated: December 2026</p>{type==="privacy"?<><h2>Information we receive</h2><p>If you contact us by email, phone or WhatsApp, we receive the information you choose to share. This website does not currently operate a server-side contact form or collect payment information.</p><h2>How we use information</h2><p>We use the details you provide only to respond to enquiries, discuss projects and provide requested services. We do not sell personal information.</p><h2>Third-party services</h2><p>Links to external websites are provided for convenience. Those websites have their own privacy practices and terms.</p><h2>Contact</h2><p>Questions about privacy? Email <a href="mailto:velocewebstudio7@gmail.com">velocewebstudio7@gmail.com</a>.</p></>:<><h2>Website information</h2><p>This website provides general information about Veloce Web Studio and examples of our work. Project examples may include demonstrations or concept work and should not be interpreted as claims about third-party client results.</p><h2>External links</h2><p>Links to external websites are provided for convenience. We are not responsible for their content or availability.</p><h2>Project engagements</h2><p>Scope, pricing, timelines, deliverables and ownership for any commissioned work will be agreed separately in writing before work begins.</p><h2>Contact</h2><p>For questions, contact <a href="mailto:velocewebstudio7@gmail.com">velocewebstudio7@gmail.com</a>.</p></>}</main>}
function NotFound(){return <main className="not-found"><span>404 / LOST IN THE LANDSCAPE</span><h1>This page took<br/><em>a different path.</em></h1><Link className="pill-link" to="/">Back to home <ArrowUpRight size={16}/></Link></main>}
function App(){usePageTop();return <><div id="top"/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/privacy" element={<Legal type="privacy"/>}/><Route path="/terms" element={<Legal type="terms"/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></>}
createRoot(document.getElementById("root")).render(<BrowserRouter><App/></BrowserRouter>);

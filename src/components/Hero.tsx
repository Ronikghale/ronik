import Image from 'next/image';
import TechOrbit from './TechOrbit';
export default function Hero(){return <section id="home" className="hero reference-hero" aria-label="Home"><h1 className="hero-accessible-title">Ronik Ghale — AI Engineer</h1><div className="hero-marquee" aria-hidden="true"><div className="hero-marquee-track"><span>RONIK GHALE • RONIK GHALE • </span><span>RONIK GHALE • RONIK GHALE • </span></div></div><Image className="hero-portrait" src="/images/ronik-hero.webp" width={867} height={1280} alt="Ronik Ghale" priority unoptimized/><TechOrbit/></section>}

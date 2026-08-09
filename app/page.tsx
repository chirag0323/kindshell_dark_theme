import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Metrics, TestimonialRail } from "@/components/site";

const pillars=["Clinical excellence","Leadership for impact","AI in healthcare","Global nursing standards","International licensing","Career coaching"];
const globeDestinations=[
 {name:"Canada",className:"canada"},{name:"USA",className:"usa"},{name:"UK",className:"uk"},{name:"India",className:"india"},{name:"Japan",className:"japan"},{name:"Australia",className:"australia"},{name:"New Zealand",className:"new-zealand"},
];

export default function Home(){return <main>
 <section className="hero"><div className="eyebrow">KINDSHELL GLOBAL <span>•</span> EST. 2017</div><h1>The Global Finishing School <em>for Nurses.</em></h1><p>Build clinical confidence, pursue international licensing, and lead the future of healthcare with education designed for your next chapter.</p><div className="actions"><Link className="button primary" href="/contact">Book a consultation <ArrowRight/></Link><Link className="button" href="/services">Explore programs</Link></div><div className="hero-card"><span>GLOBAL PROFESSIONAL PATHWAY</span><strong>India → Canada → World</strong><small>Education · licensing · leadership</small></div></section>
 <section className="split section"><div><p className="kicker">WHO WE ARE</p><h2>Where nurses become global professionals.</h2></div><div><p>Kindshell is a modern education and career platform for nurses ready to make a meaningful impact anywhere in the world. We pair high-touch mentorship with future-facing tools—from simulation training to AI-powered career guidance.</p><Link className="text-link" href="/about">Meet our founder <ArrowRight/></Link></div></section>
 <section className="section tint"><p className="kicker">WHY KINDSHELL</p><h2>An education ecosystem, built around your ambition.</h2><div className="pillars">{pillars.map((p,i)=><article key={p}><span>0{i+1}</span><h3>{p}</h3><p>Practical, human-centered learning that turns goals into a globally recognized career.</p></article>)}</div></section>
 <section className="section map"><div><p className="kicker">OUR GLOBAL COMMUNITY</p><h2>Your career has no borders.</h2><p>Mentorship, preparation and opportunity across seven nursing destinations.</p><div className="countries">Canada · USA · Australia · New Zealand · UK · India · Japan</div></div><div className="globe globe-3d" role="img" aria-label="Animated Earth showing Kindshell destinations in Canada, USA, Australia, New Zealand, UK, India and Japan"><div className="globe-sphere">{globeDestinations.map(({name,className})=><div className={`globe-pin ${className}`} key={name}><i/><b>{name}</b></div>)}</div><span>7 countries served</span></div></section>
 <Metrics />
 <section className="section dark"><div><p className="kicker gold">THE KINDSHELL DIFFERENCE</p><h2>Prepared for the exam.<br/>Ready for the world.</h2></div><ul>{["Personalized learning pathways","Experienced nurse educators & mentors","Practical simulation and interview practice","A supportive global community"].map(x=><li key={x}><CheckCircle2/>{x}</li>)}</ul></section>
 <section className="section"><p className="kicker">STORIES OF MOMENTUM</p><h2>From possibility to practice.</h2><TestimonialRail/><Link className="text-link" href="/insights">Read more insights <ArrowRight/></Link></section>
 <section className="webinar"><Sparkles/><div><p className="kicker">KINDSHELL COMMUNITY</p><h2>Your next breakthrough could start with one conversation.</h2></div><Link className="button primary" href="/community">Join a free webinar <ArrowRight/></Link></section>
 </main>}

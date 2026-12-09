import Header from "@/components/Header";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Users, Radio, Gamepad2, Cpu, Sparkles, Globe2, ShieldCheck, Zap, Compass, Layers3, Trophy, MonitorPlay, GraduationCap, Store, BriefcaseBusiness } from "lucide-react";

const worlds = [
  { name: "Social", desc: "Build your identity, connect with people and share what matters.", icon: Users, id:"social" },
  { name: "Streaming", desc: "Bring your channels, platforms and creator workflow together.", icon: Radio, id:"stream" },
  { name: "Gaming", desc: "Discover games, players, teams and competitive communities.", icon: Gamepad2, id:"gaming" },
  { name: "Devices", desc: "Explore devices, specifications and compatibility.", icon: Cpu, id:"devices" },
  { name: "Communities", desc: "Find your people, join conversations and create communities.", icon: Globe2 },
  { name: "Creator Hub", desc: "Tools, reports and resources for your creator journey.", icon: Sparkles },
  { name: "Academy", desc: "Learn skills through practical guides and learning paths.", icon: GraduationCap },
  { name: "Marketplace", desc: "Discover services, creators and digital opportunities.", icon: Store }
];

export default function Home() {
  return (
    <>
      <Header/>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow"><span className="pulse"/> The connected digital universe</div>
              <h1>Your Digital<br/><span className="gold-text">World Starts Here.</span></h1>
              <p className="hero-copy">One place to shape your identity, connect with communities, grow as a creator, explore gaming and bring your digital world together.</p>
              <div className="hero-cta">
                <Link href="/signup" className="btn btn-primary">Create your SadLink <ArrowUpRight size={16}/></Link>
                <a href="#worlds" className="btn">Explore the platform <ArrowRight size={16}/></a>
              </div>
              <div className="trust-line"><span><ShieldCheck size={14}/> Privacy-minded by design</span><span><Zap size={14}/> Performance first</span><span><Layers3 size={14}/> One connected platform</span></div>
            </div>
            <div className="hero-art" aria-label="SadLink visual identity">
              <div className="orbit"><div className="core-logo">S</div></div>
              <div className="float-card fc1"><b><Radio size={13} style={{display:"inline",marginRight:5,color:"#d4af37"}}/> Creator Studio</b><small>Your stream. Your setup.</small></div>
              <div className="float-card fc2"><b><Gamepad2 size={13} style={{display:"inline",marginRight:5,color:"#a99aff"}}/> Gaming Universe</b><small>Players · Teams · Worlds</small></div>
              <div className="float-card fc3"><b><Users size={13} style={{display:"inline",marginRight:5,color:"#d4af37"}}/> Social Identity</b><small>One profile, many possibilities.</small></div>
            </div>
          </div>
        </section>

        <section className="section" id="worlds">
          <div className="container">
            <div className="section-head"><div><div className="kicker">Explore SadLink</div><h2>One platform. Many worlds.</h2><p className="section-desc">A connected ecosystem designed to bring your digital activities into one clear, consistent experience.</p></div><Link className="btn" href="/dashboard">Open workspace <ArrowUpRight size={15}/></Link></div>
            <div className="world-grid">
              {worlds.map((item) => { const Icon = item.icon; return <a className="world-card" href={item.id ? `#${item.id}` : "/signup"} key={item.name}><div className="world-icon"><Icon size={20}/></div><h3>{item.name}</h3><p>{item.desc}</p></a>; })}
            </div>
          </div>
        </section>

        <section className="section" id="social">
          <div className="container feature-band">
            <div className="feature gold"><div className="kicker">Your identity</div><h3>One profile. Your whole story.</h3><p>Bring your social links, creator presence, gaming identity and professional profile into one place. You choose what is public.</p><div className="pill-row"><span className="pill">Public profile</span><span className="pill">Privacy controls</span><span className="pill">Connected accounts</span></div></div>
            <div className="feature" id="stream"><div className="kicker">Creator ecosystem</div><h3>Make your live workflow yours.</h3><p>Plan for a connected streaming hub with studio tools, overlays, channel organization and creator insights.</p><div className="pill-row"><span className="pill">LIVE STUDIO</span><span className="pill">Overlay editor</span><span className="pill">Stream connector</span></div></div>
          </div>
        </section>

        <section className="section" id="gaming">
          <div className="container feature-band">
            <div className="feature"><div className="kicker">Gaming universe</div><h3>Discover. Play. Connect.</h3><p>Explore game information, player profiles, teams, tournaments and gaming communities, with clear separation between official and community information.</p><div className="pill-row"><span className="pill">Games directory</span><span className="pill">Player profiles</span><span className="pill">Teams & events</span></div></div>
            <div className="feature gold" id="devices"><div className="kicker">Device intelligence</div><h3>Understand your setup.</h3><p>Explore device specifications and compatibility guidance, with clear labels for detected, user-provided and estimated information.</p><div className="pill-row"><span className="pill">Device catalog</span><span className="pill">Compatibility</span><span className="pill">Setup guidance</span></div></div>
          </div>
        </section>

        <section className="section">
          <div className="container cta-panel">
            <div><div className="kicker">Start your journey</div><h2>Make your digital world connected.</h2><p>Create your SadLink identity and get ready to explore a platform built around social, streaming and gaming.</p></div>
            <Link href="/signup" className="btn btn-primary">Get started <ArrowUpRight size={16}/></Link>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-inner"><div className="brand"><span className="brand-mark">S</span><span>SadLink<small>SOCIAL. STREAM. GAMING.</small></span></div><span>© {new Date().getFullYear()} SadLink. Foundation preview.</span><span>Built for one connected digital world.</span></div></footer>
    </>
  );
}

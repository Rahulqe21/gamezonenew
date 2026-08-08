import React, { useState } from "react";
import {
  Gamepad2, Search, Menu, X, Trophy, Flame, Sparkles, Play,
  ChevronRight, Star, Users, Clock3, Shield, Zap, Mail,
  User, Lock, Eye, EyeOff, ArrowRight, Facebook, Twitter, Instagram
} from "lucide-react";

const games = [
  { id: 1, title: "Cyber Strike", genre: "Action", rating: 4.9, players: "24K", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85", tag: "HOT" },
  { id: 2, title: "Neon Drift", genre: "Racing", rating: 4.8, players: "18K", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
  { id: 3, title: "Shadow Realm", genre: "RPG", rating: 4.7, players: "31K", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85", tag: "TOP" },
  { id: 4, title: "Galaxy Wars", genre: "Strategy", rating: 4.6, players: "12K", image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
  { id: 5, title: "Dark Hunt", genre: "Adventure", rating: 4.5, players: "16K", image: "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=900&q=85", tag: "HOT" },
  { id: 6, title: "Battle Arena", genre: "Fighting", rating: 4.8, players: "27K", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85", tag: "TOP" }
];

const news = [
  ["Next-gen gaming is here", "The biggest releases and updates coming this season.", "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80"],
  ["Championship finals announced", "Watch the world's best players battle for glory.", "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=80"],
  ["Build your ultimate setup", "Essential gear for a better competitive experience.", "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80"]
];

const centers = [
  {name:"Manic Monkee - Game Zone", city:"Surat", area:"Piplod", rating:4.5, reviews:"4.2K", type:"Amusement Center", phone:"+91 90664 32222", hours:"11:00 AM – 11:00 PM", address:"Surat - Dumas Rd, Opp. Magdalla, Piplod, Surat", image:"https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85"},
  {name:"Vortex Arena", city:"Surat", area:"Mota Varachha", rating:4.9, reviews:"69", type:"Video Arcade", phone:"", hours:"10:00 AM – 11:30 PM", address:"AR Mall, Surat", image:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85"},
  {name:"Apple Esports - GameZone", city:"Surat", area:"Adajan", rating:4.6, reviews:"178", type:"Gaming Center", phone:"", hours:"9:00 AM – 11:00 PM", address:"Honey Park Area, Adajan, Surat", image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"},
  {name:"Platinum Game Zone", city:"Surat", area:"Athwa", rating:4.2, reviews:"214", type:"Game Store", phone:"+91 80002 21195", hours:"7:30 AM – 11:30 PM", address:"Nav Mangalam Complex, City Light, Surat", image:"https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85"},
  {name:"Levelup Gamezone", city:"Surat", area:"Sagrampura", rating:4.9, reviews:"71", type:"Game Store", phone:"+91 88492 93942", hours:"10:30 AM – 11:00 PM", address:"Rajshree City Centre, Sagrampura, Surat", image:"https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=900&q=85"},
  {name:"D Tech Game Zone & Esport Club", city:"Surat", area:"Mota Varachha", rating:4.8, reviews:"42", type:"Esports Club", phone:"", hours:"9:30 AM – 11:30 PM", address:"AR Mall, Mota Varachha, Surat", image:"https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=85"},
  {name:"Playzz Station Arena", city:"Ahmedabad", area:"Chandkheda", rating:4.9, reviews:"Premium", type:"PS5 Gaming Arena", phone:"+91 73832 61016", hours:"10:00 AM – 10:00 PM", address:"136 The CBD, Vaishnodevi Ring Road, Chandkheda, Ahmedabad", image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"},
  {name:"Khel Destination", city:"Ahmedabad", area:"New Nikol", rating:4.8, reviews:"Gaming Hub", type:"PC + PS5 + Racing", phone:"+91 89349 49893", hours:"Contact center", address:"13 & 14 Fortune Sky, Fortune Circle, New Nikol, Ahmedabad", image:"https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85"},
  {name:"Plug N Play Gaming Cafe", city:"Mumbai", area:"Malad West", rating:4.9, reviews:"2500+ community", type:"PS5 Gaming Cafe", phone:"+91 75067 50009", hours:"Contact center", address:"Malad West, Mumbai", image:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85"}
];

function Centers() {
  const [city, setCity] = useState("All");
  const [selected, setSelected] = useState(null);
  const cities = ["All", "Surat", "Ahmedabad", "Mumbai"];
  const filtered = city === "All" ? centers : centers.filter(c => c.city === city);
  return <section className="section centers-section" id="centers">
    <div className="container">
      <div className="section-head">
        <div><span className="section-kicker"><Gamepad2 size={14}/> FIND YOUR ZONE</span><h2>Gaming Centers in India</h2><p>Discover nearby gaming cafés, PS5 arenas and esports centers.</p></div>
        <span className="season"><span/> Verified-style listings</span>
      </div>
      <div className="center-toolbar">
        <div className="filters">{cities.map(c => <button className={city===c?"active":""} key={c} onClick={()=>setCity(c)}>{c}</button>)}</div>
        <div className="center-search"><Search size={16}/><input placeholder="Search area or gaming center" /></div>
      </div>
      <div className="center-grid">
        {filtered.map((c,i)=><article className="center-card" key={c.name}>
          <div className="center-image" style={{backgroundImage:`url(${c.image})`}}><span className="center-city">{c.city}</span><span className="open-badge"><i/> Open today</span></div>
          <div className="center-info"><div className="center-type">{c.type}<span><Star size={12} fill="currentColor"/> {c.rating}</span></div><h3>{c.name}</h3><p className="center-area">{c.area} · {c.address}</p><div className="center-meta"><span><Clock3 size={13}/>{c.hours}</span><span><Users size={13}/>{c.reviews}</span></div><div className="center-actions"><button className="btn btn-primary" onClick={()=>setSelected(c)}>Book / Enquire</button><a className="map-btn" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name+" "+c.address)}`} target="_blank" rel="noreferrer">Directions <ArrowRight size={14}/></a></div></div>
        </article>)}
      </div>
    </div>
    {selected && <BookingModal center={selected} onClose={()=>setSelected(null)}/>}
  </section>
}

function BookingModal({center,onClose}) {
  const [submitted,setSubmitted] = useState(false);
  const submit = e => {e.preventDefault(); setSubmitted(true)};
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal booking-modal" onMouseDown={e=>e.stopPropagation()}>
    <button className="modal-close" onClick={onClose}><X/></button>
    {!submitted ? <>
      <div className="modal-logo"><Gamepad2 size={28}/></div>
      <h2>Book / Enquire</h2><p>{center.name} · {center.city}</p>
      <form onSubmit={submit}>
        <label><User size={16}/> Name<input required placeholder="Your name"/></label>
        <label><Mail size={16}/> Email<input required type="email" placeholder="you@example.com"/></label>
        <label><Clock3 size={16}/> Preferred date<input required type="date"/></label>
        <label><Users size={16}/> Players<input required type="number" min="1" max="20" placeholder="2"/></label>
        <button className="btn btn-primary full" type="submit">Send Enquiry <ArrowRight size={17}/></button>
      </form>
    </> : <div className="success-state"><div className="success-icon"><Shield size={30}/></div><h2>Enquiry received!</h2><p>This frontend demo doesn't send data to a backend. Connect your API later to save the booking.</p><button className="btn btn-primary" onClick={onClose}>Done</button></div>}
  </div></div>
}

function Header({ onLogin }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container nav">
        <a className="logo" href="#home"><span className="logo-icon"><Gamepad2 size={22}/></span>GAME<span>ZONE</span></a>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#games" onClick={() => setOpen(false)}>Games</a>
          <a href="#centers" onClick={() => setOpen(false)}>Centers</a><a href="#leaderboard" onClick={() => setOpen(false)}>Leaderboard</a>
          <a href="#news" onClick={() => setOpen(false)}>News</a>
          <a href="#community" onClick={() => setOpen(false)}>Community</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn"><Search size={19}/></button>
          <button className="btn btn-small" onClick={onLogin}>Sign In</button>
          <button className="menu-btn" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one"/>
      <div className="hero-glow glow-two"/>
      <div className="container hero-content">
        <div className="hero-copy">
          <div className="eyebrow"><span/><Flame size={16}/> THE ULTIMATE GAMING HUB</div>
          <h1>PLAY.<br/><em>COMPETE.</em><br/>CONQUER.</h1>
          <p>Discover legendary games, challenge elite players, and build your gaming legacy in one powerful community.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={onExplore}><Play size={18} fill="currentColor"/> Explore Games</button>
            <a className="btn btn-ghost" href="#leaderboard">View Leaderboard <ArrowRight size={17}/></a>
          </div>
          <div className="hero-stats">
            <div><strong>2.4M+</strong><span>Players</span></div>
            <div><strong>850+</strong><span>Games</span></div>
            <div><strong>120K+</strong><span>Daily Matches</span></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-card">
            <div className="hero-image" />
            <div className="hero-card-info">
              <div><span className="live-dot"/> LIVE NOW</div>
              <strong>Cyber Strike</strong>
              <small>24,382 players online</small>
            </div>
            <button className="play-float"><Play fill="currentColor" size={21}/></button>
          </div>
          <div className="floating-badge badge-top"><Zap size={15}/> 98% WIN RATE</div>
          <div className="floating-badge badge-bottom"><Trophy size={15}/> #01 PLAYER ONLINE</div>
        </div>
      </div>
    </section>
  );
}

function GameCard({ game }) {
  return (
    <article className="game-card">
      <div className="game-image" style={{backgroundImage:`url(${game.image})`}}>
        <span className={`tag ${game.tag.toLowerCase()}`}>{game.tag}</span>
        <button className="card-play"><Play fill="currentColor" size={18}/></button>
      </div>
      <div className="game-info">
        <div><span className="genre">{game.genre}</span><span className="rating"><Star size={13} fill="currentColor"/>{game.rating}</span></div>
        <h3>{game.title}</h3>
        <span className="players"><Users size={14}/>{game.players} playing now</span>
      </div>
    </article>
  );
}

function GamesSection() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Action", "Racing", "RPG", "Strategy", "Adventure"];
  const filtered = filter === "All" ? games : games.filter(g => g.genre === filter);
  return (
    <section className="section" id="games">
      <div className="container">
        <div className="section-head">
          <div><span className="section-kicker"><Sparkles size={14}/> DISCOVER</span><h2>Featured Games</h2><p>Find your next obsession.</p></div>
          <a href="#games" className="view-all">View all <ChevronRight size={17}/></a>
        </div>
        <div className="filters">{filters.map(f => <button className={filter===f?"active":""} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <div className="games-grid">{filtered.map(game => <GameCard key={game.id} game={game}/>)}</div>
      </div>
    </section>
  );
}

function Leaderboard() {
  const players = [
    ["01","NovaX","12,840","98%"],["02","ShadowFX","11,920","94%"],["03","Viper","11,440","92%"],["04","GhostR","10,860","89%"],["05","Blaze","10,240","87%"]
  ];
  return (
    <section className="section leaderboard-section" id="leaderboard">
      <div className="container">
        <div className="section-head">
          <div><span className="section-kicker"><Trophy size={14}/> COMPETE</span><h2>Top Players</h2><p>Legends are made here.</p></div>
          <span className="season"><span/> Season 12 • Live</span>
        </div>
        <div className="leaderboard">
          {players.map((p,i)=><div className={`player-row ${i===0?"first":""}`} key={p[1]}>
            <span className="rank">{p[0]}</span><div className="avatar">{p[1][0]}</div><strong>{p[1]}</strong><span className="score">{p[2]} XP</span><span className="win">{p[3]}</span><button className="view-btn">Profile</button>
          </div>)}
        </div>
      </div>
    </section>
  );
}

function News() {
  return <section className="section" id="news"><div className="container">
    <div className="section-head"><div><span className="section-kicker"><Flame size={14}/> LATEST</span><h2>Gaming News</h2><p>Stay ahead of the game.</p></div><a href="#news" className="view-all">All news <ChevronRight size={17}/></a></div>
    <div className="news-grid">{news.map((n,i)=><article className="news-card" key={n[0]}><div className="news-img" style={{backgroundImage:`url(${n[2]})`}}/><div className="news-copy"><span>08 AUG 2026</span><h3>{n[0]}</h3><p>{n[1]}</p><a href="#news">Read article <ArrowRight size={15}/></a></div></article>)}</div>
  </div></section>
}

function Community() {
  return <section className="community" id="community"><div className="container community-inner">
    <div><span className="section-kicker"><Users size={14}/> COMMUNITY</span><h2>Find your squad.<br/><em>Own the game.</em></h2><p>Join thousands of gamers, share strategies, find teammates, and compete in community events.</p><button className="btn btn-primary">Join Community <ArrowRight size={17}/></button></div>
    <div className="community-orb"><Gamepad2 size={90}/><span className="orb-ring r1"/><span className="orb-ring r2"/></div>
  </div></section>
}

function Footer() {
  return <footer><div className="container footer-grid"><div><a className="logo" href="#home"><span className="logo-icon"><Gamepad2 size={22}/></span>GAME<span>ZONE</span></a><p>The ultimate destination for gamers. Discover, compete, and conquer.</p><div className="socials"><a href="#home"><Facebook size={17}/></a><a href="#home"><Twitter size={17}/></a><a href="#home"><Instagram size={17}/></a></div></div><div><h4>Explore</h4><a href="#games">Games</a><a href="#leaderboard">Leaderboard</a><a href="#news">News</a></div><div><h4>Community</h4><a href="#community">Discord</a><a href="#community">Events</a><a href="#community">Forums</a></div><div><h4>Newsletter</h4><p>Get gaming news and drops.</p><div className="newsletter"><input placeholder="Your email"/><button><ArrowRight size={17}/></button></div></div></div><div className="container copyright">© 2026 GameZone. All rights reserved.<span>Made for gamers.</span></div></footer>
}

function AuthModal({ onClose }) {
  const [register, setRegister] = useState(false);
  const [show, setShow] = useState(false);
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={e=>e.stopPropagation()}>
    <button className="modal-close" onClick={onClose}><X/></button>
    <div className="modal-logo"><Gamepad2 size={28}/></div>
    <h2>{register ? "Create your account" : "Welcome back"}</h2>
    <p>{register ? "Join GameZone and start your journey." : "Sign in to continue your gaming journey."}</p>
    {register && <label><User size={16}/> Username<input placeholder="Choose a username"/></label>}
    <label><Mail size={16}/> Email<input type="email" placeholder="you@example.com"/></label>
    <label><Lock size={16}/> Password<div className="password"><input type={show?"text":"password"} placeholder="••••••••"/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
    <button className="btn btn-primary full">{register ? "Create Account" : "Sign In"} <ArrowRight size={17}/></button>
    <div className="switch">{register ? "Already have an account?" : "New to GameZone?"} <button onClick={()=>setRegister(!register)}>{register?"Sign in":"Create account"}</button></div>
  </div></div>
}

function App() {
  const [modal, setModal] = useState(false);
  const scrollGames = () => document.getElementById("games")?.scrollIntoView({behavior:"smooth"});
  return <>
    <Header onLogin={()=>setModal(true)}/>
    <main><Hero onExplore={scrollGames}/><GamesSection/><Centers/><Leaderboard/><News/><Community/></main>
    <Footer/>
    {modal && <AuthModal onClose={()=>setModal(false)}/>}
  </>;
}

export default App;
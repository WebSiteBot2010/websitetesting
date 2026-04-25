import Head from 'next/head';
import { useEffect, useState } from 'react';

export default function Home() {
  const [memberCount, setMemberCount] = useState(500);

  useEffect(() => {
    // Fetch member count from Discord API
    const fetchMemberCount = async () => {
      try {
        const response = await fetch('/api/member-count');
        const data = await response.json();
        setMemberCount(data.count);
      } catch (error) {
        console.error('Error fetching member count:', error);
      }
    };
    fetchMemberCount();
  }, []);

  return (
    <>
      <Head>
        <title>Sollary Community - Connettiti e Cresci Insieme</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="/css/style.css" />
      </Head>
      <header>
        <nav>
          <div className="logo">
            <h1>Sollary</h1>
          </div>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Chi Siamo</a></li>
            <li><a href="#forum">Forum</a></li>
            <li><a href="#events">Eventi</a></li>
            <li><a href="#join">Unisciti</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Benvenuto nella Community Sollary</h2>
          <p>Un luogo dove appassionati si incontrano, condividono idee e costruiscono insieme il futuro.</p>
          <a href="#join" className="btn">Unisciti Ora</a>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2>Chi Siamo</h2>
          <p>Sollary è una comunità vibrante di individui appassionati che condividono interessi comuni, conoscenze e esperienze. Qui trovi supporto, ispirazione e connessioni significative. La nostra missione è creare uno spazio sicuro e inclusivo dove tutti possono crescere, imparare e contribuire.</p>
          <div className="stats">
            <div className="stat">
              <h3>{memberCount}+</h3>
              <p>Membri Attivi</p>
            </div>
            <div className="stat">
              <h3>1000+</h3>
              <p>Discussioni</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Eventi Organizzati</p>
            </div>
          </div>
        </div>
      </section>

      <section id="forum" className="forum">
        <div className="container">
          <h2>Forum della Community</h2>
          <div className="forum-categories">
            <div className="category">
              <h3>Discussioni Generali</h3>
              <p>Parla di tutto ciò che ti interessa con la comunità.</p>
              <span className="post-count">142 discussioni</span>
            </div>
            <div className="category">
              <h3>Progetti e Idee</h3>
              <p>Condividi i tuoi progetti e ottieni feedback dalla comunità.</p>
              <span className="post-count">89 discussioni</span>
            </div>
            <div className="category">
              <h3>Eventi e Incontri</h3>
              <p>Organizza e partecipa a eventi comunitari.</p>
              <span className="post-count">23 discussioni</span>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="events">
        <div className="container">
          <h2>Prossimi Eventi</h2>
          <div className="event-grid">
            <div className="event">
              <h3>Meetup Mensile</h3>
              <p>Data: 15 Maggio 2024</p>
              <p>Unisciti a noi per networking e discussioni.</p>
              <a href="#" className="btn-small">Partecipa</a>
            </div>
            <div className="event">
              <h3>Workshop Online</h3>
              <p>Data: 22 Maggio 2024</p>
              <p>Impara nuove competenze con esperti della comunità.</p>
              <a href="#" className="btn-small">Iscriviti</a>
            </div>
            <div className="event">
              <h3>Hackathon Comunitario</h3>
              <p>Data: 5-7 Giugno 2024</p>
              <p>Collaboriamo su progetti innovativi.</p>
              <a href="#" className="btn-small">Unisciti</a>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="join">
        <div className="container">
          <h2>Unisciti alla Community</h2>
          <p>Diventa parte della nostra comunità e inizia a contribuire oggi stesso!</p>
          <form onSubmit={handleJoinSubmit}>
            <input type="text" placeholder="Nome" required />
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Interessi (opzionale)" />
            <button type="submit" className="btn">Unisciti</button>
          </form>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Sollary</h3>
              <p>Una comunità per crescere insieme.</p>
            </div>
            <div className="footer-section">
              <h3>Link Utili</h3>
              <ul>
                <li><a href="#about">Chi Siamo</a></li>
                <li><a href="#forum">Forum</a></li>
                <li><a href="#events">Eventi</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contatti</h3>
              <p>Email: info@sollary.net</p>
              <p>Social: @sollarycommunity</p>
            </div>
          </div>
          <p>&copy; 2024 Sollary Community. Tutti i diritti riservati.</p>
        </div>
      </footer>

      <script src="/js/script.js"></script>
    </>
  );

  function handleJoinSubmit(e) {
    e.preventDefault();
    alert('Grazie per esserti unito alla nostra comunità! Ti invieremo presto un\'email di conferma.');
    e.target.reset();
  }
}
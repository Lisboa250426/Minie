import React from "react";
import {
  Instagram, MessageCircle, Heart, ArrowUpRight, Menu, X,
  Sparkles, Shirt, Baby, Gift, MapPin
} from "lucide-react";

// ================== PERSONALIZE AQUI ==================
// Coloque o @ do Instagram da loja, sem o símbolo @.
const INSTAGRAM_USER = "minie._modainfantil";
// Coloque o telefone da vendedora com DDI + DDD, somente números.
// Exemplo: 5511999999999
const WHATSAPP_NUMBER = "55j11960773729";
// Edite a mensagem que será enviada ao abrir o WhatsApp.
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Miniê Moda Infantil e gostaria de conhecer as peças.";
// Opcional: informe cidade/bairro ou endereço de atendimento.
const STORE_LOCATION = "Atendimento online — consulte a vendedora";
// ======================================================

const instagramUrl = `https://instagram.com/${INSTAGRAM_USER.replace("@", "")}`;
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const highlights = [
  { icon: <Baby />, title: "Moda infantil", text: "Peças pensadas para acompanhar cada fase da infância." },
  { icon: <Heart />, title: "Feito com carinho", text: "Uma seleção especial para vestir momentos felizes." },
  { icon: <Sparkles />, title: "Looks cheios de charme", text: "Conforto, delicadeza e personalidade em cada detalhe." },
];

const collections = [
  { number: "01", title: "Pequenos momentos", text: "Looks delicados para passeios, brincadeiras e dias especiais.", tone: "peach" },
  { number: "02", title: "Conforto para brincar", text: "Ideias de combinações para acompanhar a diversão dos pequenos.", tone: "sage" },
  { number: "03", title: "Detalhes que encantam", text: "Inspirações fofas para presentear e celebrar cada descoberta.", tone: "pink" },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <div className="announcement">Pequenos looks, grandes momentos <span>♡</span></div>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Miniê Moda Infantil - início">
          <span className="brand-heart">♡</span>
          <span className="brand-name">Miniê</span>
          <span className="brand-sub">MODA INFANTIL</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#sobre" onClick={closeMenu}>A Miniê</a>
          <a href="#colecoes" onClick={closeMenu}>Inspirações</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Fale com a vendedora <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> UM MUNDO DE FO-FU-RAS</span>
            <h1>Pequenos looks,<br /><em>grandes momentos.</em></h1>
            <p>Bem-vindo(a) à Miniê! Um cantinho cheio de encanto, carinho e inspirações para vestir a infância com leveza.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#colecoes">Conheça a Miniê <ArrowUpRight size={17} /></a>
              <a className="button button-light" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={17} /> Nosso Instagram</a>
            </div>
            <div className="hero-note"><span>♡</span> Moda infantil escolhida com amor.</div>
          </div>
          <div className="hero-art">
            <div className="hero-image-frame">
              <img src="/images/identidade-minie.webp" alt="Identidade visual da Miniê Moda Infantil, com ilustrações infantis e materiais da marca" />
            </div>
            <span className="floating-heart heart-one">♡</span>
            <span className="floating-heart heart-two">♡</span>
            <span className="art-caption">feito com carinho <Heart size={15} fill="currentColor" /></span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Mensagem da marca">
          <span>♡</span><p>Infância é feita de descobertas, sorrisos e memórias. A gente ama fazer parte de cada capítulo!</p><span>♡</span>
        </section>

        <section className="section about" id="sobre">
          <div className="section-heading">
            <span className="eyebrow">COM CARINHO, MINIÊ</span>
            <h2>Mais do que roupinhas,<br /><em>momentos para guardar.</em></h2>
            <p>A Miniê Moda Infantil nasceu para celebrar a alegria de ser criança. Aqui você encontra inspirações de looks e novidades selecionadas com muito cuidado.</p>
          </div>
          <div className="feature-grid">
            {highlights.map((item) => (
              <article className="feature-card" key={item.title}>
                <div className="feature-icon">{item.icon}</div>
                <h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="collections-section" id="colecoes">
          <div className="section section-inner">
            <div className="collection-heading">
              <div><span className="eyebrow">UM POUQUINHO DO NOSSO UNIVERSO</span><h2>Inspirações <em>Miniê</em></h2></div>
              <p>Descubra ideias e acompanhe as novidades pelas nossas redes sociais.</p>
            </div>
            <div className="collection-grid">
              {collections.map((item) => (
                <article className={`collection-card ${item.tone}`} key={item.number}>
                  <div className="collection-top"><span>{item.number}</span><Heart size={22} /></div>
                  <div className="collection-illustration"><Shirt strokeWidth={1.1} /></div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                  <a href={instagramUrl} target="_blank" rel="noreferrer">Ver novidades <ArrowUpRight size={15} /></a>
                </article>
              ))}
            </div>
            <p className="collection-disclaimer">As imagens e publicações de produtos, disponibilidade, tamanhos e valores são divulgados diretamente nos nossos canais de atendimento.</p>
          </div>
        </section>

        <section className="social-section">
          <div className="social-card">
            <div className="social-decoration">♡</div>
            <span className="eyebrow">ACOMPANHE A GENTE</span>
            <h2>Tem novidade? A Miniê <em>mostra por lá!</em></h2>
            <p>Siga nosso Instagram para ver novidades, inspirações, fotos das peças e comunicados da loja.</p>
            <a className="button button-primary" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} /> @{INSTAGRAM_USER.replace("@", "")} <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="contact-section section" id="contato">
          <div className="contact-copy">
            <span className="eyebrow">VAMOS CONVERSAR?</span>
            <h2>Estamos aqui para<br /><em>te atender com carinho.</em></h2>
            <p>Quer saber mais sobre uma peça, tamanhos, disponibilidade ou novidades? Entre em contato diretamente com a nossa vendedora.</p>
            <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Conversar com a vendedora <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <div className="contact-detail"><span className="detail-icon"><MessageCircle /></span><div><small>ATENDIMENTO</small><strong>Fale pelo WhatsApp</strong><a href={whatsappUrl} target="_blank" rel="noreferrer">Iniciar conversa <ArrowUpRight size={14} /></a></div></div>
            <div className="contact-detail"><span className="detail-icon"><Instagram /></span><div><small>INSTAGRAM</small><strong>@{INSTAGRAM_USER.replace("@", "")}</strong><a href={instagramUrl} target="_blank" rel="noreferrer">Visitar perfil <ArrowUpRight size={14} /></a></div></div>
            <div className="contact-detail"><span className="detail-icon"><MapPin /></span><div><small>ONDE ESTAMOS</small><strong>{STORE_LOCATION}</strong><span className="detail-muted">Consulte as informações com a vendedora</span></div></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-heart">♡</span><span className="brand-name">Miniê</span><span className="brand-sub">MODA INFANTIL</span></a>
        <p>Pequenos looks, grandes momentos.</p>
        <div className="footer-socials">
          <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
        </div>
        <small>© {new Date().getFullYear()} Miniê Moda Infantil. Feito com ♡</small>
      </footer>
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Fale com a vendedora pelo WhatsApp"><MessageCircle /></a>
    </div>
  );
}

export default App;
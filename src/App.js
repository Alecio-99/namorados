import React from 'react';
import './styles.css';
import Namorado from "./img/vi1.png";
import Namorado1  from "./img/vi2.png";
import Namorado2 from "./img/vi3.png";
import Namorado3 from "./img/vi4.jpg";
import Header from "./Header/Header";
import Texto from "./Header/Texto";
import Fim from "./Header/Fim";
import YouTube from './Header/YouTube';
import Link from './Header/Link';

const photos = [
  { src: Namorado, alt: "Casal em um momento especial", title: "Dia dos namorados" },
  { src: Namorado1, alt: "Recordação romântica do casal", title: "Dia dos namorados" },
  { src: Namorado2, alt: "Memória feliz do casal", title: "Dia dos namorados" },
  { src: Namorado3, alt: "Mais uma lembrança de amor", title: "Dia dos namorados" },
];

const App = () => { 
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="hero__eyebrow">Uma homenagem feita com amor</p>
        <h1 className="Feliz">Feliz Dia dos Namorados!</h1>
        <p className="hero__subtitle">
          Um cantinho especial para guardar nossas memórias, nossas palavras e o sentimento bonito que cresce a cada dia.
        </p>
      </section>

      <section className="gallery-section" aria-label="Galeria de memórias">
        <div className="section-heading">
          <span>Nossas lembranças</span>
          <h2>Momentos que contam a nossa história</h2>
        </div>

        <div className="photo-gallery">
          {photos.map((photo) => (
            <figure className="photo-card" key={photo.src}>
              <img src={photo.src} alt={photo.alt} title={photo.title} />
            </figure>
          ))}
        </div>
      </section>

      <section className="letters-section" aria-label="Mensagens românticas">
        <Texto />
        <Fim />
        <Header />
      </section>

      <section className="video-section" aria-label="Vídeo especial">
        <YouTube /> 
        <div className="video-container">
          <Link />
        </div>
      </section>
    </main>
  );
};

export default App;


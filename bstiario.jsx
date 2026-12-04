import './App.css';
import './Sidebar.css';
import { useState } from 'react';

import StandertP from './StandertP.jsx';
import coelho from './assets/Bun_Bunny_29.webp';
import coelho1 from './assets/Cupcake_Bunny_29.webp';
import coelho2 from './assets/Dust_Bunny_29.webp';
import coelho3 from './assets/Forest_Bunny_29.webp';
import coelho4 from './assets/Forest_Bunny28Neutral29.webp';
import coelho5 from './assets/Ghost_Bunny_29.webp';
import coelho6 from './assets/Space_Bunny_29.webp';
import coelho7 from './assets/Lost_Sprout_Mole_29.webp';
import coelho8 from './assets/Milkshake_Bunny_29.webp';
import coelho9 from './assets/Sprout_Bunny_29.webp';
import coelho10 from './assets/Pancake_Bunny_29.webp';
import coelho11 from './assets/Slime_Bunny_29.webp';

  const listaBestas = [
    { id: 1, nome: "Bun Bunny", imagem: coelho, hp: 35, local: "Vast Forest", descricao: "Um coelho macio que adora pular por aí." },
    { id: 2, nome: "Cupcake Bunny", imagem: coelho1, hp: 80, local: "Sweetheart's Castle", descricao: "Parece delicioso, mas dá cabeçadas fortes." },
    { id: 3, nome: "Dust Bunny", imagem: coelho2, hp: 15, local: "Junkyard", descricao: "Feito de poeira acumulada. Faz você espirrar." },
    { id: 4, nome: "Forest Bunny", imagem: coelho3, hp: 25, local: "Vast Forest", descricao: "Um coelho comum da floresta." },
    { id: 5, nome: "Forest Bunny?", imagem: coelho4, hp: 40, local: "Vast Forest", descricao: "Algo parece ligeiramente estranho nele..." },
    { id: 6, nome: "Ghost Bunny", imagem: coelho5, hp: 120, local: "Lost Forest", descricao: "Flutua silenciosamente entre as árvores." },
    { id: 7, nome: "Space Bunny", imagem: coelho6, hp: 150, local: "Otherworld", descricao: "Usa um capacete espacial improvisado." },
    { id: 8, nome: "Lost Sprout Mole", imagem: coelho7, hp: 30, local: "Vast Forest", descricao: "Completamente perdido e procurando o caminho de casa." },
    { id: 9, nome: "Milkshake Bunny", imagem: coelho8, hp: 95, local: "Orange Oasis", descricao: "Refrescante, mas muito agitado." },
    { id: 10, nome: "Sprout Bunny", imagem: coelho9, hp: 45, local: "Vast Forest", descricao: "Tem um broto crescendo no topo da cabeça." },
    { id: 11, nome: "Pancake Bunny", imagem: coelho10, hp: 110, local: "Orange Oasis", descricao: "Coberto com manteiga e xarope." },
    { id: 12, nome: "Slime Bunny", imagem: coelho11, hp: 200, local: "Humphrey", descricao: "Gelatinoso e difícil de acertar." },
    
  ];


  function Card({ besta, aoClicar }) {
    return (
      <div className="card" onClick={() => aoClicar(besta)}>
        <div>
          <img src={besta.imagem} alt={besta.nome} />
          <h1>{besta.nome}</h1>
        </div>
      </div>
    );
  }


  function JanelaDetalhes({ besta, aoFechar }) {
    if (!besta) return null;

    return (
      <>
        <div className="overlay" onClick={aoFechar} />

        <aside className="sidebar-detalhes">
          <button className="btn-fechar" onClick={aoFechar}>✕ Fechar</button>
          
          <img src={besta.imagem} alt={besta.nome} className="detalhe-img" />
          <h2>{besta.nome}</h2>
          
          <div className="detalhe-info">
            <p><strong>HP:</strong> {besta.hp}</p>
            <p><strong>Localização:</strong> {besta.local}</p>
            <p className="descricao">{besta.descricao}</p>
          </div>
        </aside>
      </>
    );
  }

  export function App() {
    
    const [bestaSelecionada, setBestaSelecionada] = useState(null);

    return (
      <>
        <StandertP />
        
        <section className="cards-grid" aria-label="Bestiário">
          {listaBestas.map((besta) => (
            <Card 
              key={besta.id} 
              besta={besta} 
              aoClicar={setBestaSelecionada} 
            />
          ))}
        </section>

      
        <JanelaDetalhes 
          besta={bestaSelecionada} 
          aoFechar={() => setBestaSelecionada(null)} 
        />
      </>
    );
  }

  export default App;

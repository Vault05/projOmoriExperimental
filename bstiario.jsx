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
import breadk from './assets/Bread_Kids.webp'
import mato from './assets/Celery_29.webp'
import cilantro from './assets/Cilantro_29.webp';
import coelhoTeimoso from './assets/coelho-teimoso.webp';
import copyPastaNormal from './assets/COPYPASTANORMAL.webp';
import creepyPastaNormal from './assets/CREEPYPASTANORMAL.webp';
import dialUp from './assets/Dial-Up_29.webp';
import doombox from './assets/Doombox_29.webp';
import ginger from './assets/Ginger_29.webp';
import harold from './assets/Harold_29.webp';
import horseButt from './assets/Horse_Butt_29.webp';
import horseHead from './assets/Horse_Head_29.webp';
import hushPuppy from './assets/HushPuppy_(Neutral).webp';
import labRat from './assets/Lab_Rat_29.webp';
import livingBread from './assets/Living_Bread_(Neutral).webp';
import lucius from './assets/Lucius_29.webp';
import marsha from './assets/Marsha_(Neutral).webp';
import mixtape from './assets/Mixtape_29.webp';
import mussel from './assets/Mussel_29.webp';
import porcupie from './assets/Porcupie_(Neutral).webp';
import pottedPlant from './assets/Potted_Plant_(Neutral).webp';
import rareBear from './assets/Rare_Bear_29.webp';
import reverseMermaid from './assets/Reverse_Mermaid_29.webp';
import ssSnake from './assets/S.S._Snake_29.webp';
import sharkFin from './assets/Shark_Fin_29.webp';
import sharkPlane from './assets/Shark_Plane_29.webp';
import snotBubble from './assets/Snot_Bubble_29.webp';
import snowPile from './assets/Snow_Pile_29.webp';
import ufo from './assets/U.F.O._29.webp';
import venusFlytrap from './assets/Venus_Flytrap_29.webp';
import watermimic from './assets/Watermimic_29.webp';
import weirdSproutMole from './assets/Weird_Sprout_Mole_29.webp';
import wormbot from './assets/Wormbot_29.webp';
import wormhole from './assets/Wormhole_29.webp';


 const listaBestas = [
 { id: 1, nome: "Bun Bunny", imagem: coelho, hp: 35, defesa: 1, ataque: null, local: "Vast Forest", descricao: "Um coelho macio que adora pular por aí." },
  { id: 2, nome: "Cupcake Bunny", imagem: coelho1, hp: 80, defesa: 15, ataque: 15, local: "Sweetheart's Castle", descricao: "Parece delicioso, mas dá cabeçadas fortes." },
  { id: 3, nome: "Dust Bunny", imagem: coelho2, hp: 15, defesa: 1, ataque: null, local: "Junkyard", descricao: "Feito de poeira acumulada. Faz você espirrar." },
  { id: 4, nome: "Forest Bunny", imagem: coelho3, hp: 25, defesa: 2, ataque: 10, local: "Vast Forest", descricao: "Um coelho comum da floresta." },
  { id: 5, nome: "Forest Bunny?", imagem: coelho4, hp: 40, defesa: 6, ataque: 13, local: "Vast Forest", descricao: "Algo parece ligeiramente estranho nele..." },
  { id: 6, nome: "Ghost Bunny", imagem: coelho5, hp: 120, defesa: 10, ataque: 20, local: "Lost Forest", descricao: "Flutua silenciosamente entre as árvores." },
  { id: 7, nome: "Space Bunny", imagem: coelho6, hp: 150, defesa: 7, ataque: 12, local: "Otherworld", descricao: "Usa um capacete espacial improvisado." },
  { id: 8, nome: "Lost Sprout Mole", imagem: coelho7, hp: 30, defesa: 8, ataque: 11, local: "Vast Forest", descricao: "Completamente perdido e procurando o caminho de casa." },
  { id: 9, nome: "Milkshake Bunny", imagem: coelho8, hp: 95, defesa: 4, ataque: null, local: "Orange Oasis", descricao: "Refrescante, mas muito agitado." },
  { id: 10, nome: "Sprout Bunny", imagem: coelho9, hp: 45, defesa: 3, ataque: null, local: "Vast Forest", descricao: "Tem um broto crescendo no topo da cabeça." },
  { id: 11, nome: "Pancake Bunny", imagem: coelho10, hp: 110, defesa: 10, ataque: 10, local: "Orange Oasis", descricao: "Coberto com manteiga e xarope." },
  { id: 12, nome: "Slime Bunny", imagem: coelho11, hp: 200, defesa: 5, ataque: 57, local: "Humphrey", descricao: "Gelatinoso e difícil de acertar." },
  { id: 13, nome: "Bread Kids", imagem: breadk, hp: 140, defesa: 5, ataque: null, local: "Faraway Town / Dream World", descricao: "Um grupo animado de crianças feitas de pão." },
  { id: 14, nome: "Celery (Neutral)", imagem: mato, hp: 90, defesa: 3, ataque: null, local: "Humphrey", descricao: "Um talo de aipo em estado neutro, crocante e imprevisível." },
  { id: 15, nome: "Cilantro", imagem: cilantro, hp: 85, defesa: 2, ataque: null, local: "Humphrey", descricao: "Tempero verde que divide opiniões até em batalha." },
  { id: 16, nome: "Coelho Teimoso", imagem: coelhoTeimoso, hp: 60, defesa: 6, ataque: null, local: "Vast Forest", descricao: "Recusa-se a recuar mesmo quando está em desvantagem." },
  { id: 17, nome: "COPYPASTANORMAL", imagem: copyPastaNormal, hp: 120, defesa: 4, ataque: null, local: "Deep Well / Black Space", descricao: "Uma entidade repetitiva nascida de textos copiados e colados." },
  { id: 18, nome: "CREEPYPASTANORMAL", imagem: creepyPastaNormal, hp: 160, defesa: 7, ataque: null, local: "Black Space", descricao: "Carrega um ar sombrio e perturba quem olha por muito tempo." },
  { id: 19, nome: "Dial-Up", imagem: dialUp, hp: 100, defesa: 5, ataque: null, local: "Junkyard", descricao: "Emite sons nostálgicos de conexão lenta antes de atacar." },
  { id: 20, nome: "Doombox", imagem: doombox, hp: 180, defesa: 10, ataque: null, local: "Junkyard", descricao: "Uma caixa de som pesada que dispara graves ameaçadores." },
  { id: 21, nome: "Ginger", imagem: ginger, hp: 95, defesa: 4, ataque: null, local: "Orange Oasis", descricao: "Pequena e apimentada, com energia de sobra." },
  { id: 22, nome: "Harold", imagem: harold, hp: 130, defesa: 6, ataque: null, local: "Otherworld", descricao: "Tem uma expressão séria que esconde golpes firmes." },
  { id: 23, nome: "Horse Butt", imagem: horseButt, hp: 75, defesa: 8, ataque: null, local: "Orange Oasis", descricao: "A parte traseira de um cavalo — surpreendentemente resistente." },
  { id: 24, nome: "Horse Head", imagem: horseHead, hp: 115, defesa: 5, ataque: null, local: "Orange Oasis", descricao: "A parte frontal de um cavalo, sempre atenta aos arredores." },
  { id: 25, nome: "Hush Puppy (Neutral)", imagem: hushPuppy, hp: 80, defesa: 33, ataque: 40, local: "Humphrey", descricao: "Um bolinho frito calmo que mantém a compostura." },
  { id: 26, nome: "Lab Rat", imagem: labRat, hp: 70, defesa: 3, ataque: null, local: "Junkyard", descricao: "Rato ágil acostumado a testes e labirintos metálicos." },
  { id: 27, nome: "Living Bread (Neutral)", imagem: livingBread, hp: 110, defesa: 5, ataque: null, local: "Humphrey", descricao: "Pão com vida própria, quentinho e cheio de atitude." },
  { id: 28, nome: "Lucius", imagem: lucius, hp: 150, defesa: 8, ataque: null, local: "Otherworld", descricao: "Um oponente peculiar com postura confiante." },
  { id: 29, nome: "Marsha (Neutral)", imagem: marsha, hp: 85, defesa: 4, ataque: null, local: "Humphrey", descricao: "Mantém o ritmo tranquilo mesmo no meio do caos." },
  { id: 30, nome: "Mixtape", imagem: mixtape, hp: 105, defesa: 5, ataque: null, local: "Junkyard", descricao: "Reúne faixas variadas e batidas que pegam desprevenido." },
  { id: 31, nome: "Mussel", imagem: mussel, hp: 90, defesa: 12, ataque: null, local: "Humphrey", descricao: "Protegido por uma concha dura que absorve impactos." },
  { id: 32, nome: "Porcupie (Neutral)", imagem: porcupie, hp: 100, defesa: 7, ataque: null, local: "Vast Forest", descricao: "Coberto de espinhos que punem ataques descuidados." },
  { id: 33, nome: "Potted Plant (Neutral)", imagem: pottedPlant, hp: 65, defesa: 25, ataque: 20, local: "Vast Forest", descricao: "Uma planta em vaso que não sai do lugar, mas resiste bem." },
  { id: 34, nome: "Rare Bear", imagem: rareBear, hp: 220, defesa: 12, ataque: null, local: "Deep Well", descricao: "Difícil de encontrar e com resistência impressionante." },
  { id: 35, nome: "Reverse Mermaid", imagem: reverseMermaid, hp: 135, defesa: 6, ataque: null, local: "Humphrey", descricao: "Inverte a lógica tradicional de sereia de um jeito bizarro." },
  { id: 36, nome: "S.S. Snake", imagem: ssSnake, hp: 125, defesa: 25, ataque: 60, local: "Orange Oasis", descricao: "Desliza rápido pela areia com movimentos sinuosos." },
  { id: 37, nome: "Shark Fin", imagem: sharkFin, hp: 110, defesa: 7, ataque: null, local: "Humphrey", descricao: "Apenas a barbatana já avisa que há perigo por perto." },
  { id: 38, nome: "Shark Plane", imagem: sharkPlane, hp: 170, defesa: 8, ataque: null, local: "Otherworld", descricao: "Mistura de tubarão e aeronave pronta para rasantes." },
  { id: 39, nome: "Snot Bubble", imagem: snotBubble, hp: 50, defesa: 2, ataque: null, local: "Vast Forest", descricao: "Frágil à primeira vista, mas estoura com efeito incômodo." },
  { id: 40, nome: "Snow Pile", imagem: snowPile, hp: 95, defesa: 6, ataque: null, local: "Snowglobe Mountain", descricao: "Um monte de neve compactada que amortece golpes." },
  { id: 41, nome: "U.F.O.", imagem: ufo, hp: 190, defesa: 2, ataque: 10, local: "Otherworld", descricao: "Disco voador misterioso que zomba das leis da física." },
  { id: 42, nome: "Venus Flytrap", imagem: venusFlytrap, hp: 130, defesa: 6, ataque: null, local: "Lost Forest", descricao: "Planta carnívora que fecha rápido quando algo se aproxima." },
  { id: 43, nome: "Watermimic", imagem: watermimic, hp: 145, defesa: 7, ataque: null, local: "Humphrey", descricao: "Imita formas aquáticas e engana os sentidos." },
  { id: 44, nome: "Weird Sprout Mole", imagem: weirdSproutMole, hp: 80, defesa: 4, ataque: null, local: "Vast Forest", descricao: "Um Sprout Mole fora do padrão com comportamento estranho." },
  { id: 45, nome: "Wormbot", imagem: wormbot, hp: 210, defesa: 14, ataque: null, local: "Junkyard", descricao: "Máquina articulada feita de metal pesado e engrenagens." },
  { id: 46, nome: "Wormhole", imagem: wormhole, hp: 250, defesa: 8, ataque: 10, local: "Black Space", descricao: "Uma fenda instável no espaço que desafia qualquer lógica." },
];
  function Card({ besta, aoClicar }) {
    return (
      <div className="card" onClick={() => aoClicar(besta)}>
        <div>
          <img src={besta.imagem} alt={besta.nome}/>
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
          <button className="btn-fechar" onClick={aoFechar}>✕ </button>
          
          <img src={besta.imagem} alt={besta.nome} className="detalhe-img" />
          <h2>{besta.nome}</h2>
          
          
          
          <div className="detalhe-info">
            <p><strong>HP:</strong> {besta.hp}</p>
            <p><strong>Defesa:</strong> {besta.defesa}</p>
            <p><strong>Ataque:</strong> {besta.ataque}</p>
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

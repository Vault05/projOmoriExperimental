import './App.css'
import './sidebarRota.css'
import StandartP from './StandartP'
import rota1 from'./assets/Omori_wakeup_day_gif.webp'
import rota2 from'./assets/MariandSunnyrecital2.webp'

import { useState } from 'react';

const listarotas = [
  {
    id: 1,
    nome: "SUNNY ROUTE",
    imagem: rota1,
    descricao: "Ao escolher abrir a porta para Kel em \"Três dias restantes\" e \"Dois dias restantes\", Sunny entra na Rota Ensolarada, também conhecida como Rota Verdadeira. Nesta trajetória, Sunny começa a encarar a realidade depois de passar quatro anos recluso em casa e antes de sua mudança, que acontecerá em poucos dias.\n\nGrande parte da história ocorre em Cidade Distante. Enquanto Sunny se reconecta com seus antigos amigos, ele também busca descobrir a verdade sobre a morte de Mari, um acontecimento que fez o grupo se afastar no passado. A partir desse ponto, a narrativa deixa os segmentos principais do Headspace e passa a acompanhar a tentativa de Sunny de seguir em frente.\n\nO desfecho da Rota Ensolarada acontece após Sunny acordar na Casa do Manjericão e lutar contra Basil em seu quarto. Os dois são nocauteados e levados ao hospital. Durante o desmaio, Sunny enfrenta Omori no Espaço Branco pela última vez pelo controle de sua mente.\n\nA luta contra Omori não pode ser vencida. Depois que Omori domina Sunny, o jogo apresenta uma tela especial na qual o jogador pode decidir continuar apenas ao atingir a quinta fase da batalha. Caso o jogador desista antes disso, poderá tentar novamente desde o início da luta."
  
  },
  { id: 2,
     nome: "BOM FINAL",
     imagem: rota2,
      descricao: "Se o jogador optar por continuar depois de perder para OMORI, a luta com ele será retomada, mas a única opção de SUNNY será JOGAR.\ Isso permite que SUNNY toque seu dueto com MARI, que estava planejada para ser apresentada no recital no dia em que ela morreu. Após a apresentação, OMORI abre mão do controle da mente de SUNNY e desaparece.\ ENSOLARADO então acorda no hospital e começa a chorar, antes de se levantar numa sala rodeada de diversas flores entregues pelos habitantes da cidade. Sair da sala provoca SUNNY com aparições fantasmagóricas de ambos ESPAÇO LIVRE variantes de seus amigos e do MANJERICÃO ESTRANHO partindo em direções opostas.\ Perseguir seus amigos leva a um beco sem saída com uma porta pela qual SUNNY se recusa a passar. Perseguindo o ESTRANHO leva ao quarto de hospital de BASIL, onde os amigos de SUNNY estão esperando.\ SUNNY está na porta diante de BASIL e seus amigos, finalmente pronto para lhes contar a verdade. Os créditos rolam enquanto uma vista da paisagem passando pela janela do carro de SUNNY é sobreposta pela letra."
   },
  
];
  function Card({ rota, aoClicar }) {
    return (
      <div className="card" onClick={() => aoClicar(rota)}>
        <div>
          <img src={rota.imagem} alt={rota.nome} />
          <h1>{rota.nome}</h1>
        </div>
      </div>
    );
  }


  function JanelaDetalhes({ rota, aoFechar }) {
    if (!rota) return null;

    return (
      <>
        <div className="overlay" onClick={aoFechar} />

        <aside className="sidebar-detalhes">
          <button className="btn-fechar" onClick={aoFechar}>✕</button>
          
          <img src={rota.imagem} alt={rota.nome} className="detalhe-img" />
          <h2></h2>
          
          <div className="detalhe-info">
            <strong>Descrição</strong>
            <p className="descricao">{rota.descricao}</p>
          </div>
        </aside>
      </>
    );
  }

  export function App() {
    
    const [rotaSelecionada, setrotaSelecionada] = useState(null);

    return (
      <>
        <StandartP />
        
        <section className="cards-grid" aria-label="rotas">
          {listarotas.map((rota) => (
            <Card 
              key={rota.id} 
              rota={rota} 
              aoClicar={setrotaSelecionada} 
            />
          ))}
        </section>

      
        <JanelaDetalhes 
          rota={rotaSelecionada} 
          aoFechar={() => setrotaSelecionada(null)} 
        />
      </>
    );
  }

export default App

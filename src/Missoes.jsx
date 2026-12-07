import { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import {quests} from './data/quests.js'
import {QuestCard} from './components/QuestCard/questCard.jsx'
import './App.css'

function QuestPage({filteredQuests, selecMissoes}){
  return(
    <section className='sectPage'>
      {filteredQuests.map((quest) => {
        const {description, ...questData} = quest
        return(
        <QuestCard 
        key={quest.id}
        {...questData}
        onClick={() => selecMissoes(quest)}/>
          )
      })}
    </section>
  )
}

function BtnFiltro({setFiltro, filtro}){
  return(
  <section className='sectFilters'>
    <button onClick={() => setFiltro(null)}> Todos </button>
    {[...new Set(quests.flatMap((quest) => quest.filter.slice(1)))].sort((a, b) => a.localeCompare(b, 'pt-BR')).map((filter) => (
    <button key={filter} onClick={() => setFiltro(filter)}> {filter} </button>
))}
  </section>
)
}

function Missoesinfo({isOpen, onClose, MissoesData}) {
  useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event) => {
            if(event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return() => {
            window.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = 'unset'
        }
  }, [isOpen, onClose])
  if (!isOpen || !MissoesData) return null;
  return(
    <section className='sectBkDrop'>
      <section className='sectCardOp'>
        <h2>Missão:</h2>
          <h3>{MissoesData.title}</h3>
        <h2>Descrição:</h2> 
          <h3>{MissoesData.description}</h3>
      </section>
    </section>
  )
}

function Main({filtro, setFiltro}){
  return(
  <>
  <Header />
  <BtnFiltro setFiltro={setFiltro} filtro={filtro}/>
  </>
  );
}

function Missoes() {
  const [missoesSelec, selecMissoes] = useState(null);
  const [filtro, setFiltro] = useState(null);
  const filteredQuests = quests.filter((quest) => {
    return filtro === null || quest.filter.includes(filtro);
  }

  )
  return (
    <>
    <Main filtro={filtro} setFiltro={setFiltro}/>
    <QuestPage filteredQuests={filteredQuests} selecMissoes={selecMissoes}/>
    <Missoesinfo isOpen={Boolean(missoesSelec)} MissoesData={missoesSelec} onClose={() => selecMissoes(null)} />
    </>
  );
}

export default Missoes

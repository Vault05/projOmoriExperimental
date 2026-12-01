import './App.jsx'
import { useState, useEffect } from 'react';
import StandartP from './standartP.jsx'
const users = ['Omori', 'Kel', 'Aubrey', 'Hero', 'Personagens']
function ItemCard({ name, type, user, info, location, filters = [], onClick }) {
    const filtersClasses = filters.map((filter) => `filter-${filter}`).join(" ");
    return (
        <div className={`itemEntry ${filtersClasses} ${type}`} onClick={onClick}>
            <div className='itemEntryHeader'>
                <h2 className='itemName'>{name.toUpperCase()}</h2>
                <h3 className='itemType'>({type})</h3>
            </div>
            <div className='itemEntryContent'>
                {(users.includes(user)) ? (
                        (type === 'Arma') ? (
                            <p><b>Arma de:</b> {user}</p>
                        ) : (
                            <p><b>Amuleto de:</b> {user}</p>
                        )
                    ) : (
                        <p><b>Uso:</b> {Array.isArray(user) ? user[0] : user}</p>
                    )}
                <p><b>Descrição:</b> {Array.isArray(info) ? info[0] : info}</p>
                <p><b>Localização:</b> {Array.isArray(location) ? location[0] : location}</p>
            </div>
        </div>
    )
}
function ItemsCardInfo({ isOpen, onClose, itemData }) {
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
    if (!isOpen || !itemData) return null;
    return (
        <div className='itemsWindowBackdrop'>
            <div className={`itemsCardWindow ${itemData.type}`} onClick={(e) => e.stopPropagation()}>
                <button className='windowCloseBtn' onClick={onClose} title='Fechar'>✕</button>
                <div className='itemsWindowHeader'>
                    <h2>{itemData.name}</h2>
                    <i>{itemData.type}</i>
                </div>
                <div className='itemsWindowBody'>
                    {(users.includes(itemData.user)) ? (
                        (itemData.type === 'Arma') ? (
                            <p><b>Arma de:</b> {itemData.user}</p>
                        ) : (
                            <p><b>Amuleto de:</b> {itemData.user}</p>
                        )
                    ) : (
                        <div>
                            <b>Uso:</b>
                            {Array.isArray(itemData.user) ? ( 
                                itemData.user.map((paragraph, index) => (<p key={index} style={{ paddingLeft: '1.2rem', marginTop:'0.3rem' }}>{paragraph}</p>))
                            ) : ( <p>{itemData.user}</p> )} 
                        </div>
                    )}
                    <div>
                        <b>Descrição:</b>
                        {Array.isArray(itemData.info) ? ( 
                            itemData.info.map((paragraph, index) => (<p key={index} style={{ paddingLeft: '1.2rem', marginTop:'0.3rem' }}>{paragraph}</p>))
                        ) : ( <p>{itemData.info}</p> )}
                    </div>
                    <div>
                        <b>Localização:</b> 
                        {Array.isArray(itemData.location) ? ( 
                            itemData.location.map((paragraph, index) => (<p key={index} style={{ paddingLeft: '1.2rem', marginTop: '0.3rem' }}>{paragraph}</p>))
                        ) : ( <p>{itemData.location}</p> )}
                    </div>
                    {itemData.stats && (
                        <div className='itemStats'>
                            {Object.values(itemData.stats).map((stat, index) => (
                                <span key={index}>{stat} </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
function ItemsP() {
    const [ selectedItem, setSelectedItem ] = useState(null);
    const [ activeFilter, setActiveFilter ] = useState('todos');
    const items = [
        {id: 'shiny-knife',
            name: 'Faca Brilhante',
            type: 'Arma',
            user: 'Omori',
            info: 'Uma faca brilhante novinha. É possível ver seu reflexo na lâmina',
            location: 'Encontrado no início do prólogo, jogada em um lugar aleatório',
            filters: ['weapon', 'omori'],
            stats: {
                heart: 'Heart: 0',
                juice: 'Juice: 0',
                attack: 'ATK: +5',
                defense: 'DEF: 0',
                speed: 'SPD: 0',
                luck: 'LUCK: 0'
            }
        },
        {id: 'pan',
            name: 'Frigideira',
            type: 'Arma',
            user: 'Hero',
            info: 'Menos efetiva do que um micro-ondas. Lanches restaurarão mais Coração em batalha',
            location: ['Encontrada na Cozinha Real do Castelo sa Sweetheart.', 'Pode ser pega ao interagir com uma das panelas brilhantes na parede da cozinha, depois que o grupo termina de assar um bolo.' ],
            filters: ['weapon', 'hero'],
            stats: {
                heart: 'Heart: +30',
                juice: 'Juice: 0',
                attack: 'ATK: +7',
                defense: 'DEF: 0',
                speed: 'SPD: 0',
                luck: 'LUCK: 0'
            }
        },
        {id: '5-leaf-clover',
            name: 'Trevo de 5 folhas',
            type: 'Amuleto',
            user: 'Personagens',
            info: 'É mesmo um trevo a essa altura? Sorte aumenta com mais Energia.',
            location: [ 'Recebido por completar a missão Palito de Lama', 'pode ser feita no Campo de Taboas' ],
            filters: ['charm', 'anyCharacter'],
            stats: {
                heart: 'Heart: 0',
                juice: 'Juice: 0',
                attack: 'ATK: 0',
                defense: 'DEF: 0',
                speed: 'SPD: 0',
                luck: 'LUCK: Energy + 2'
            }
        },
        {id: 'orange-joe',
            name: 'Orange Joe',
            type: 'Comida',
            user: 'Consumível',
            info: 'O refrigerante favorito do Kel. Café com sabor de laranja',
            location: [ 'Um das muitas comidas obtíveis na Cidade de Faraway' , 'Como a maioria das comidas na Cidade de Faraway, não tem muito efeito em recuperar Coração ou Suco' ],
            filters: ['snack', 'anyCharacter'],
            stats: {
                heart: 'Heart: 0',
                juice: 'Juice: +3',
                value: 'R$: 1,00'
            }
        },
        {id: 'lion-teeth',
            name: 'Dente-De-Leão',
            type: 'Brinquedo',
            user: 'Brinquedo',
            info: 'Tem um efeito calmante. Remove a Emoção de um amigo ou inimigo',
            location: [ 'Esmagar uma melancia em vários locais' , '1. Floresta Vasta', '2. Floresta de  Vagalumes', 'Completar a missão Paradeiro de Duckie Jr.', 'Cortar Young Shroom', '1. Castelo da Sweethear', '2. Floresta Vasta', '3. Oásis Laranja', 'Pode ser Comprado por 250 Clams do Party Jash na Festa Fantasmam ou da Caixa de Correio da Floresta de Vagalumes e Boss Rush' ],
            filters: ['toy', 'anyFoe']
        },
        {id: 'ancient-code',
            name: 'Código Antigo',
            type: 'Importante',
            user: [ 'Esse item pode ser usado por meio do inventário', 'Usá-lo revela uma foto que mostra a senha para abrir a entrada escondida à masmorra Breaven encontrada debaixo da sub-área Cemitério de Torradas no Oásis Laranja', 'Porém, ele não é necessário para abrir a entrada se o jogador já descobriu o código sozinho.' ],
            info: 'Um código misterioso... O que será que significa?',
            location: ["Encontrado ao cavar um local específico no primeiro andar do Dino's Dig", "É cercado por três lápides de torrada"],
            filters: ['important']
        },
    ]
    const availableFilters = [...new Set(items.flatMap((item) => item.filters ?? []))]
    const sortedItems = [...items].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    return( /*Colocar itens em const items e usar o mesmo sistema de filtros utilizado em personagens; Estruturar o prop-modal card de items; adicionar os filtros (funcionalidade incluida)*/
        <>
            <StandartP />
            <main className='itemsMain'>
                <div className='itemsFilters'>
                    <button type='button' className={`filterButton ${activeFilter === 'todos' ? 'active' : ''}`} aria-pressed={activeFilter === 'todos'} onClick={() => setActiveFilter('todos')}>Todos</button>
                    {availableFilters.map((filter) => (<button key={filter} type="button" className={`filterButton ${activeFilter === filter ? 'active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter.charAt(0).toUpperCase() + filter.slice(1)}</button>))}
                        <div className="filterButtons" aria-label="Filtrar personagens"></div>
                </div>
                <div className='itemsGrid'>
                    {sortedItems.map((item) => (<ItemCard key={item.id} {...item} onClick = {() => setSelectedItem(item)}/>))}
                </div>
            </main>
            <ItemsCardInfo isOpen={Boolean(selectedItem)} itemData={selectedItem} onClose={() => setSelectedItem(null)}/>
        </>
    )
}
export default ItemsP;
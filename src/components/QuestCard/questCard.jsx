export function QuestCard({title, world, type, location, item, reward, description, missable, image, onClick})
{
return(
<section className='cardContainer' onClick={onClick}>
      <article className='cardPrincipal'>
        <h2>{title}</h2>
        {image &&<img src={image} alt={title}/>}
      </article>
      <article className='cardTexto'>
        <span>Mundo: {world}</span><br/>
        <span>Tipo: {type}</span><br/>
        <span>Localizacao: {location}</span> <br/>
        <span>Itens: {item}</span> <br/>
        <span>Recompensa: {reward}</span> <br/>
        <span>Situacao: {missable ? 'Perdivel' : 'Nao Perdivel'}</span> 
      </article>
      <section><p>{description}</p></section>
</section>
)
}

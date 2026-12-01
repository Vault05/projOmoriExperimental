// import { useState } from 'react';
//import react items
import StandartP from './standartP.jsx';
//import standart
//import images
import './App.css';
//import css
function StoryBody() {
    /* const itemsDetails = [
        {id: 'Sunny',
            details: 'Sunny é o protagonista da história, clique para mais detalhes',
            link: 
        },
    ]*/
    return(
        <main className='storyBody'>
            <aside className='storySidebar'>
                <h2>Tabela de Conteúdos</h2>
                <div className='contentLinks'>
                    <ul>
                        <li><a href='#visaoGeral'>Visão Geral</a></li>
                        <li>
                            <a href='#rotaSunny'>Rota do Sunny</a>
                            <ul>
                                <li><a href='#sunnyGoodEnd'>Final bom</a></li>
                                <li><a href='#sunnySecretEnd'>Final secreto</a></li>
                                <li><a href='#sunnyBadEnd'>Final ruim</a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </aside>
            <div className='storyMain'>
                <div className='storySpoilerWarning'>
                    <div className='warningImg'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#e64045" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                            <path d="M12 9v4"/>
                            <path d="M12 17h.01"/>
                        </svg>
                    </div>
                    <div className='warningContent'>
                        <div className='warningContentHeader'><h3>AVISO DE SPOILERS!</h3></div>
                        <div className='warningContentBody'><p>Esta sessão está repleta de spoilers, pois aborda toda a história do jogo, focando mais na narrativa do que na jogativa. Caso você não tenha concluído o jogo ou queira jogar, não é recomendado acessar esta página e quaisquer outras que contenham aviso sobre possíveis spoilers, de modo que sua experiência permaneça agradável.</p></div>
                    </div>
                </div>
                <div className='sectionStoryHeader' id='visaoGeral'>
                    <h2>Visão Geral</h2>
                </div>
                <section className='storyContentSection'>
                    <p>O enredo do jogo se dividirá em duas "rotas" quando <span className='storyAccentItem'>Sunny</span> acordar na manhã do <span className='storyAccentItem'>Terceiro dia (THREE DAYS LEFT)</span> após concluir o <span className='storyAccentItem'>Prólogo</span>. <span className='storyAccentItem'>Kel</span> baterá na porta, pedindo que você passeie com ele. A rota tomada depende de como você responder às batidas: atender à porta ou ignorá-la.</p>
                    <p>A ROTA DO SUNNY é o caminho principal do jogo. A rota toma efeito ao atender as batidas de <span className='storyAccentItem'>Kel</span> na porta na casa de <span className='storyAccentItem'>Sunny</span> e participar nos segmentos da <span className='storyAccentItem'>Cidade de Faraway</span>. Em termos de conteúdo, a <span className='storyAccentItem'>Cidade de Faraway</span> pode ser explorada e essa rota também fornecerá uma resolução adequada à história. Todos os finais podem ser conquistados nessa rota, com pequenas variações em cada um dependendo de escolhas menores.</p>
                    <p>A <span className='storyAccentItem'>"Rota do Omori"</span> é a rota alternativa onde <span className='storyAccentItem'>Sunny</span> decide não atender as batidas de <span className='storyAccentItem'>Kel</span>, se isolando mais do que antes. Em vez disso, ele fará as tarefas dadas pela sua mãe enquanto continua a lidar com <span className='storyAccentItem'>SOMETHING</span>. Essa rota expande notavelmente o conteúdo do <span className='storyAccentItem'>Mundo dos Sonhos (HEADSPACE)</span>, mas não oferece uma resolução adequada à história pois SUNNY não consegue explorar a <span className='storyAccentItem'>Cidade de Faraway</span> e se reconectar com os velhos amigos.</p>
                </section>
                <div className='sectionStoryHeader' id='rotaSunny'>
                    <h2>Rota do Sunny</h2>
                </div>
                <section className='storyContentSection'>
                    <p>Se <span className='storyAccentItem'>Sunny</span> esoclher abrir a porta para <span className='storyAccentItem'>Kel</span> durante ambos <span className='storyAccentItem'>Terceiro dia</span> e <span className='storyAccentItem'>Segundo dia</span>, ele será levado para a <span className='storyAccentItem'>Rota do Sunny</span>, também conhecida como a <span className='storyAccentItem'>"Rota Verdadeira"</span> no guia de estratégia oficial e nos dados do jogo. Nessa rota, a história gira em torno de <span className='storyAccentItem'>Sunny</span> decidindo encarar a realidade após passar quatro anos como um <span className='storyAccentItem'>Hikikomori</span>, antes de se mudar em quatro dias. A maior parte da história toma lugar na <span className='storyAccentItem'>Cidade de Faraway</span>.</p>
                    <p>Junto disso, ele se reconecta com seus velhos amigos enquanto tenta descobrir a verdade por trás da morte de <span className='storyAccentItem'>Mari</span>, que fez com que o grupo se separasse no passado. Note que quando o jogador estiver nessa rota, a história se afastará dos segmentos do <span className='storyAccentItem'>Mundo dos Sonhos</span> e se tornará mais focada na jornada de <span className='storyAccentItem'>Sunny</span> tentando seguir em frente.</p>
                    <p>Os finais da <span className='storyAccentItem'>Rota do Sunny</span> podem ser obtidos ao lutar com <span className='storyAccentItem'>Basil</span> em seu quarto após acordar na <span className='storyAccentItem'>Casa do Basil</span>. Depois da briga entre <span className='storyAccentItem'>Sunny</span> e <span className='storyAccentItem'>Basil</span>, os dois desmaiam e são levados ao hospital. Inconsciente, <span className='storyAccentItem'>Sunny</span> encontra <span className='storyAccentItem'>Omori</span> no <span className='storyAccentItem'>White Space</span> e batalha com ele pelo controle uma última vez. É impossível vencer a luta contra <span className='storyAccentItem'>Omori</span>. Porém, depois que <span className='storyAccentItem'>Omori</span> supera <span className='storyAccentItem'>Sunny</span>, isso resultará numa tela de fim de jogo única onde o jogador pode escolher continuar ou não continuar, somente ao alcançar a quinta fase da batalha. Perder antes desse ponto pedirá para você tentar de novo, reiniciando a luta do começo.</p>
                    <div className='storyTextAppend'><div className='sectionStoryHeader' id='sunnyGoodEnd'>
                        <h3>FINAL BOM</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador escolher continuar após perder para <span className='storyAccentItem'>Omori</span>, a luta com ele continuará, mas a única opção de <span className='storyAccentItem'>Sunny</span> será tocar. Isso permite que <span className='storyAccentItem'>Sunny</span> toque seu dueto com <span className='storyAccentItem'>Mari</span>, que estava planejado para ser tocado no recital no dia em que ela morreu. Após a performance, <span className='storyAccentItem'>Omori</span> cede o controle da mente de <span className='storyAccentItem'>Sunny</span> e desaparece.</p>
                        <p>Seguir os amigos leva a um caminho sem saída com uma porta pela qual <span className='storyAccentItem'>Sunny</span> se recusa a passar. Seguir o <span className='storyAccentItem'>Estranho</span> leva ao quarto de hospital do <span className='storyAccentItem'>Basil</span>, onde os amigos de <span className='storyAccentItem'>Sunny</span> esperam. <span className='storyAccentItem'>Sunny</span> fica na porta diante de <span className='storyAccentItem'>Basil</span> e seus amigos, finalmente pronto para contar a verdade. Os créditos aparecem enquanto uma paisagem passa pela janela do carro de <span className='storyAccentItem'>Sunny</span>.</p>
                        <p><span className='storyAccentItem'>Sunny</span> acorda no hospital e começa a chorar, antes de se levantar num quarto cercado por várias flores dadas pelos cidadãos. Sair do quarto mostra a <span className='storyAccentItem'>Sunny</span> aparições das variantes de seus amigos no <span className='storyAccentItem'>Mundo dos Sonhos</span> e do <span className='storyAccentItem'>Estranho</span> de <span className='storyAccentItem'>Basil</span> indo em direções opostas.</p>
                    </section>
                    <div className='sectionStoryHeader' id='sunnySecretEnd'>
                        <h3>FINAL SECRETO</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador regou as plantas de <span className='storyAccentItem'>Basil</span> durante <span className='storyAccentItem'>Segundo dias</span> no <span className='storyAccentItem'>Mundo dos Sonhos</span>, uma cutscene extra é adicionada após os créditos do <span className='storyAccentItem'>Final Bom</span>. <span className='storyAccentItem'>Basil</span> desperta e encontra <span className='storyAccentItem'>Sunny</span> olhando para ele.</p>
                        <p>Os dois se encaram e sorriem enquanto seus <span className='storyAccentItem'>"SOMETHINGs"</span> desaparecem, mostrando que, apesar de como os outros reagiram, o fardo que eles carregaram por quatro anos foi retirado e ambos estão prontos para seguir em frente.</p>
                    </section>
                    <div className='sectionStoryHeader' id='sunnyBadEnd'>
                        <h3>FINAL RUIM</h3>
                    </div>
                    <section className='storyContentSection'>
                        <p>Se o jogador escolher não tentar de novo ou continuar após perder para <span className='storyAccentItem'>Omori</span>, ele ganhará o controle sobre a mente de <span className='storyAccentItem'>Sunny</span>. Dali, <span className='storyAccentItem'>Omori</span> acorda no <span className='storyAccentItem'>White Space</span> novamente. Quando ele entra no <span className='storyAccentItem'>Quarto do vizinho</span> para se reunir com os amigos, todos parecem estranhamente silenciosos. Porém, ao invés de sair para o <span className='storyAccentItem'>Mundo dos Sonhos</span> para outra aventura, <span className='storyAccentItem'>Omori</span> encontra-se no corpo de <span className='storyAccentItem'>Sunny</span>, na sacada do hospital. Incapaz de aceitar a verdade, a única opção é pular, levando <span className='storyAccentItem'>Sunny</span> a cair do prédio até sua suposta morte enquanto os créditos tocam.</p>
                    </section></div>
                </section>
                
            </div>
        </main>
    )
}
function StoryP() {
    return (
        <>
            <StandartP />
            <StoryBody />
        </>
    );
}
export default StoryP;
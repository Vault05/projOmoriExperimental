import omoriLogo from './assets/omoriLogo.png';
import { Link } from 'react-router-dom';
import './App.css'
function StandartP() {
    return (
        <header className="geralHeader">
            <div className="headerLogo">
                <Link to='/'><img src={omoriLogo} height="100px" /></Link>
            </div>
            <nav className="geralNav">
                <Link to='/Characters'>Personagens</Link>
                <a href="#">Bestiário</a>
                <Link to='/Achievements'>Conquistas</Link> 
                <Link to='/Story'>História</Link> 
                <Link to='/Map'>Mapa</Link>
                <Link to='/Locations'>Locais</Link>
                <a href="#">Mecânicas</a>
                <Link to='/Items'>Itens</Link>
                <a href="#">Missões</a>
            </nav>
        </header>
    )
}
export default StandartP;
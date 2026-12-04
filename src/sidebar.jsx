:root { /*colors*/
    --white: #ffffff;
    --black: #000000;
    --light-gray: #f5f5f5;
    --dark-purple: #2d1b3d;
    --soft-purple: #6b4f7c;
    --red-accent: #c0392b;
    --yellow-light: #f9e79f;
    --blue-dark: #1a3c4a;
    --bg: #faf8f3;
    --paper: #ffffff;
    --ink: #1c1c1c;
    --ink-soft: #4a4a46;
    --red: #b7282d;
    --teal: #3e7c82;
    --yellow: #e3b23c;
    --line: #1c1c1c;
    --font-display: 'Permanent Marker', cursive;
    --font-body: 'Work Sans', sans-serif;
    --handwritten: 'Segoe Script';
    /**/
    --headspace-lime: #93f0e4;
    --headspace-blue: #101dc6;
    --headspace-pink: #fec2fc;
    --headspace-green: #20fcef;
    --headspace-shadow: #101dc6;
    --headspace-purple: #6c0fff;
}
.cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(18rem, 18rem));
    justify-content: center;
    padding: 4rem;
}

.card{
    width: 85%;
    max-width: 19rem;
    min-height: 15rem;
    overflow: hidden;
    padding: 0.6rem;
    background: var(--paper);
    border: 2px solid var(--line);
    box-shadow: 0px 0px 0 var(--headspace-shadow);
    cursor: pointer;
    transition: transform 360ms ease, box-shadow 360ms ease;
}
.card:hover {
    transform: translate(-1px, -2px);
    box-shadow: 13px 13px 0 var(--headspace-shadow);
}

.card img {
    display: block;
    width: 100%;
    height: 12rem;
    aspect-ratio: 5 / 3;
    object-fit: cover;
    background: var(--headspace-lime);
    border: 2px solid var(--line);
}
.card h1 {
    margin-top: 0.75rem;
    font-family: var(--font-display);
    font-size: 1.25rem;
    line-height: 1.2;
}

.card h2 {
    margin-top: 0.35rem;
    font-size: 1rem;
}

@media (prefers-reduced-motion: reduce) {
    .card {
        transition: none;
    }

    .card:hover {
        transform: none;
    }
}
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.842);
  z-index: 998;
}

.sidebar-detalhes {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 30%;
  height: 100%;
  max-width: 95vw;
  max-height: 80vh;
  overflow-y: auto;
  background-color: #121212;
  color: white;
  border: 3px solid rgba(62, 0, 179, 0.884);
  padding: 25px;
  z-index: 999;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}


.btn-fechar {
  align-self: flex-end;
  background: transparent;
  color: white;
  border: 1px solid white;
  padding: 6px 10px;
  cursor: pointer;
  font-weight: bold;
  border-radius: 20px;
}

.btn-fechar:hover {
  background: white;
  color: black;
  border-radius: 20px;
}
.sidebar-detalhes h2 {
  text-align: center;
  border-bottom: 1px solid #444;
  padding-bottom: 8px;
}

.detalhe-info {
  margin-top: 15px;
  line-height: 1.6;
  font-size: x-large;
  font-family: var(--theme-page-headings-font), rubik, helvetica, arial, sans-serif;
}

.descricao {
  color: #ccc;
  white-space: pre-line;
  font-size: 25px;

}
.detalhe-img {
  width: 40%;
  object-fit: contain;
  margin: 7px auto;
}

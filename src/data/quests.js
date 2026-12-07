import {questImages} from './questImages.js'
export const baseQuests = [

{
  id: 'stuffed-toy',
  title: 'Stuffed toy',
  world: 'Headspace',
  type: 'Principal',
  location: 'Neighbors Room',
  item: 'Stuffed toy',
  reward: 'none',
  description: "Durante o PROLOGUE, OMORI visita NEIGHBOR'S ROOM e encontra AUBREY, KEL e HERO. Ao falar com AUBREY, ela pede ajuda para achar seu STUFFED TOY, que KEL escondeu dentro de uma melancia à esquerda da sala. Basta interagir com a melancia para pegar o item e devolvê-lo a AUBREY para concluir a missão obrigatória e avançar no jogo.",
  missable: false,
  filter: ['stuffed-toy', 'headspace', 'principal']
},

{
  id: 'basil',
  title: 'Basil',
  world: 'Headspace',
  type: 'Principal',
  location: 'Headspace',
  item: 'none',
  reward: 'none',
  description: 'BASIL (originalmente chamada de MISSING GRANDSON) é a missão principal de OMORI. Ela começa após BASIL desaparecer durante uma visita à sua casa no início do jogo, servindo como a motivação central para o grupo explorar todo o HEADSPACE.',
  missable: false,
  filter: ['basil', 'headspace', 'principal']
},

{
  id: 'daisy-dilemma',
  title: 'Daisy dilemma',
  world: 'Headspace',
  type: 'Optional',
  location: 'Forest Playground, Last Resort',
  item: 'Flower Puzzle',
  reward: 'Daisy(Charm)',
  description: 'DAISY pede ajuda para encontrar um FLOWER PUZZLE para dar ao seu crush, NEB. Para concluir essa missão secundária, vá até o JUNKYARD de OTHERWORLD, pegue o item dentro de uma lixeira no JUNKYARD MAP 3 (logo antes do primeiro CONVEYOR-BOT) e devolva-o a DAISY.',
  missable: true,
  filter: ['daisy-dilemma', 'headspace', 'secundaria']
},

{
  id: 'trash-pick-up',
  title: 'Trash Pick-Up',
  world: 'Faraway Town',
  type: 'Secundária',
  location: 'Faraway Park',
  item: 'Trash',
  reward: 'Ethereal CD',
  description: "Durante THREE DAYS LEFT, SUNNY e KEL encontram uma OLD LADY em uma barraca na parte norte de FARAWAY PARK. Ao conversar com ela, SUNNY recebe a tarefa de ajudar a manter FARAWAY TOWN limpa, recolhendo os pedaços de TRASH espalhados pelas diferentes áreas da cidade. Os itens podem ser encontrados durante os três dias de exploração em FARAWAY TOWN, com exceção do interior de RECYCULTIST'S HQ. Após reunir todo o lixo necessário, basta retornar à OLD LADY para concluir a missão e receber um ETHEREAL CD.",
  missable: false,
  filter: ['trash-pick-up', 'faraway-town', 'secundaria']
},

{
  id: 'missing-shears',
  title: 'Missing Shears',
  world: 'Faraway Town',
  type: 'Secundária',
  location: 'Vance and Kim\'s House',
  item: 'Garden shears',
  reward: 'House access',
  description: "Durante THREE DAYS LEFT, SUNNY e KEL encontram uma RED-GLASSES LADY cuidando de seu jardim em FARAWAY TOWN. Ao conversar com ela, a mulher pede ajuda para encontrar suas GARDEN SHEARS perdidas. O objeto pode ser encontrado na calçada, próximo à casa. Basta recolhê-lo e devolvê-lo à mulher para concluir a missão e receber acesso à sua residência.",
  missable: false,
  filter: ['missing-shears', 'faraway-town', 'secundaria']
},

{
  id: 'medication',
  title: 'Medication',
  world: 'Faraway Town',
  type: 'Secundária',
  location: 'Charlene\'s House',
  item: 'Prescription medication',
  reward: 'House access',
  description: "Durante THREE DAYS LEFT, SUNNY e KEL encontram a YELLOW BUN GRANNY em frente à sua residência, localizada no final de UPPER RIGHT STREET. Ela precisa de ajuda para conseguir seus medicamentos e entrega a SUNNY sua PRESCRIPTION e ID CARD. Vá até a farmácia dentro de OTHERMART, converse com o PHARMACIST e obtenha a medicação solicitada. Retorne à residência e entregue os medicamentos à senhora para concluir a missão e receber acesso à casa.",
  missable: false,
  filter: ['medication', 'faraway-town', 'secundaria']
},

{
  id: 'company',
  title: 'Company',
  world: 'Faraway Town',
  type: 'Secundária',
  location: 'Faraway Park',
  item: 'none',
  reward: 'Small sketch',
  description: "Durante THREE DAYS LEFT, SUNNY e KEL encontram MINCY desenhando em FARAWAY PARK. Ao conversar com ela, KEL percebe que a jovem artista está desanimada por não receber incentivo sobre seus desenhos. KEL a encoraja a continuar desenhando, iniciando uma missão que acompanha MINCY durante os três dias em FARAWAY TOWN. É necessário encontrá-la nos diferentes locais em que aparece, tanto pela manhã quanto à tarde, e incentivá-la em cada encontro. Ao concluir todos os encontros, MINCY entrega um SMALL SKETCH de SUNNY e KEL.",
  missable: true,
  filter: ['company', 'faraway-town', 'secundaria']
}

]

export const quests = baseQuests.map((quest) => ({
  ...quest,
  image: questImages[quest.id] ?? null,
}))

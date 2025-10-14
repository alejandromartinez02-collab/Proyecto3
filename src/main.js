const reviews = [
  {
    id: 1,
    name: 'susan smith',
    job: 'web developer',
    img: 'https://www.course-api.com/images/people/person-1.jpeg',
    text: "I'm baby meggings twee health goth +1. Bicycle rights tummeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: 'anna johnson',
    job: 'web designer',
    img: 'https://www.course-api.com/images/people/person-2.jpeg',
    text: 'Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt the balance that was in the air: they left behind their artisanal heritage, to be reborn as web designers.',
  },
  {
    id: 3,
    name: 'peter jones',
    job: 'intern',
    img: 'https://www.course-api.com/images/people/person-4.jpeg',
    text: 'Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tat, health goth migas meggings, the boss, whatever, they gave the job to peter.',
  },
  {
    id: 4,
    name: 'bill anderson',
    job: 'the boss',
    img: 'https://www.course-api.com/images/people/person-3.jpeg',
    text: 'Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe. DIY tote bag drinking vinegar, cornhole shoreditch pop-up messenger bag as a web developer and boss.',
  },
];
const imagenPersona = document.getElementById('imagen-persona');
const autor = document.getElementById('autor');
const trabajo = document.getElementById('trabajo');
const info = document.getElementById('info');

const botonAnterior = document.querySelector('.boton-anterior');
const botonSiguiente = document.querySelector('.boton-siguiente');
const botonAleatorio = document.querySelector('.boton-aleatorio');

let currentItem = 0; 

function mostrarResena(persona) {
  const item = reviews[persona];

  imagenPersona.src = item.img;
  autor.textContent = item.name;
  trabajo.textContent = item.job;
  info.textContent = item.text;
  }
  document.addEventListener('DOMContentLoaded', () => {
  mostrarResena(currentItem); 
  let numeroEntre0y5 = Math.floor(Math.random()*(10-5+1))+5;
  console.log(numeroEntre0y5)
});

botonSiguiente.addEventListener('click', () => {
  currentItem++; 
  if (currentItem > reviews.length - 1) {
    currentItem = 0; 
  }
  mostrarResena(currentItem);
});

botonAnterior.addEventListener('click',() => {
  currentItem--;
  if (currentItem < 0){
    currentItem = reviews.length - 1;
  }
  mostrarResena(currentItem);

})
botonAleatorio.addEventListener('click', () => {
currentItem = Math.floor(Math.random()*4);
mostrarResena(currentItem);
})
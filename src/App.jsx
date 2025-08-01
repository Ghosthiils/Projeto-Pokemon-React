
import './App.css'
import Card from './card'
function App() {

  const pokemon1 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    numero: '1',
    nome: 'bubassauro',
    tipo: 'planta venenosa'
  }
  const pokemon2 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png',
    numero: '2',
    nome: 'Ivissauro',
    tipo: 'planta venenosa'
  }
  const pokemon3 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png',
    numero: '3',
    nome: 'Venassauro',
    tipo: 'planta venenosa'
  }
  const pokemon4 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    numero: '4',
    nome: 'charmander',
    tipo: 'Fogao a lenha'
  }
  const pokemon5 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png',
    numero: '5',
    nome: ' Charmeleon',
    tipo: 'Fogo'
  }
  const pokemon6 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    numero: '6',
    nome: 'charizard',
    tipo: 'Fogo'
  }
  const pokemon7 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    numero: '7',
    nome: 'Squirtle',
    tipo: 'Agua'
  }
  const pokemon8 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png',
    numero: '8',
    nome: ' Wartortle',
    tipo: 'Agua'
  }
  const pokemon9 = {
    foto: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png',
    numero: '9',
    nome: 'Blastoise',
    tipo: 'Agua'
  }
  

 
const Pokemon = [pokemon1, pokemon2, pokemon3, pokemon4, pokemon5, pokemon6, pokemon7, pokemon8, pokemon9]
  return (
    <>
    <div className='logo'>
      
<img src="src/assets/pokémon.png" />
</div>

   
    <div className='lista'>
     {
      Pokemon.map(function (pokemon) {
        return <Card info={pokemon} />
      }
     ) 
     
     }
     </div>
     <iframe width="560" height="315" src="https://www.youtube.com/embed/-PlAg8R9TG4?si=dIQ8JLMYuffOQ8xC" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
     <br />

<div className='btn-musica'>
  
     <div className='musica'>
     <iframe
  width="0"
  height="0"
  src="https://www.youtube.com/embed/mE8E3nT2U70?autoplay=1&loop=1&playlist=mE8E3nT2U70"
  title="Música de Fundo"
  frameBorder="0"
  allow="autoplay"
/>
</div>
</div>

    </>
  )
}

export default App


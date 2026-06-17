async function fetchdata(){
  try{
    const PokemonName = document.getElementById('PokemonName').value.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${PokemonName}`);
    if(!response.ok){
      throw new Error(`couldnot fetch data: ${response.status}`);
    }

    const data = await response.json();  
    const PokemonSprite =
data.sprites.other['official-artwork'].front_default;                     // here we are fetching the data from the pokeapi and then we are getting the sprite of the pokemon and then we are displaying it on the webpage
    const imgElement = document.getElementById('PokemonSprite');           //converts json data into a javascript object 
    imgElement.src = PokemonSprite;
    imgElement.style.display = 'block';
    console.log(data);  
  } catch (error) {
    console.error('Error fetching data:', error);
  }
  const input = document.getElementById('PokemonName');

input.addEventListener('keydown', function(event){

  if(event.key === 'Enter'){

    fetchdata();
  }
}
)
};

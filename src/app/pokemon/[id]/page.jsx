export default async function PokemonDetail({ params }) {
  const { id } = await params;

  //fetch data pokemon by id
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch Pokémon data");
  }
  // lalu tampilkan

  const data = await res.json();

  return (
    <div >
      <h1>Pokemon {id} </h1>
      <img
      src={data.sprites.front_default} 
      alt={data.name}
      />
      <h2>{data.name}</h2>
    </div>
  );
}
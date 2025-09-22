'use client'

import axios from "axios";
import { useEffect, useState } from "react";

// Helper function untuk warna tipe (tetap sama)
const getTypeColor = (type) => {
    const colors = {
      normal: 'bg-gray-400 text-black', fire: 'bg-red-500 text-white', water: 'bg-blue-500 text-white',
      electric: 'bg-yellow-400 text-black', grass: 'bg-green-500 text-white', ice: 'bg-cyan-300 text-black',
      fighting: 'bg-orange-700 text-white', poison: 'bg-purple-600 text-white', ground: 'bg-yellow-600 text-white',
      flying: 'bg-indigo-400 text-white', psychic: 'bg-pink-500 text-white', bug: 'bg-lime-500 text-black',
      rock: 'bg-stone-500 text-white', ghost: 'bg-indigo-800 text-white', dragon: 'bg-teal-600 text-white',
      dark: 'bg-gray-800 text-white', steel: 'bg-slate-400 text-black', fairy: 'bg-pink-300 text-black',
    };
    return colors[type.toLowerCase()] || 'bg-gray-200 text-black';
};

// Data stats contoh (tetap sama)
const exampleStats = [
    { name: 'HP', value: 78, color: 'bg-red-500' }, { name: 'ATK', value: 84, color: 'bg-orange-500' },
    { name: 'DEF', value: 78, color: 'bg-yellow-500' }, { name: 'SPD', value: 100, color: 'bg-blue-500' },
];

export default function Pokemon() {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getDataPokemon = async () => {
            try {
                // Langkah 1: Ambil daftar awal Pokemon (hanya nama dan ID)
                const response = await axios.get("https://pokeapi.deno.dev/pokemon?limit=20");
                const pokemonList = response.data;

                // Langkah 2: Ambil data detail untuk setiap Pokemon secara bersamaan
                const detailedPokemonData = await Promise.all(
                    pokemonList.map(async (pokemon) => {
                        const detailResponse = await axios.get(`https://pokeapi.deno.dev/pokemon/${pokemon.name.toLowerCase()}`);
                        return detailResponse.data;
                    })
                );
                
                setPokemons(detailedPokemonData);
            } catch (err) {
                setError("Gagal memuat data Pokemon.");
                console.error("Detail Error:", err);
            } finally {
                setLoading(false);
            }
        };
        getDataPokemon();
    }, []);

    // ... (Bagian if loading & if error tetap sama)
    if (loading) return <div className="flex justify-center items-center h-screen bg-gray-900 text-white">Loading Pokedex...</div>;
    if (error) return <div className="flex justify-center items-center h-screen bg-gray-900 text-red-500">{error}</div>;

    return (
        <main className="bg-gray-900 min-h-screen p-4">
            <div className="container mx-auto">
                <h1 className="text-4xl font-bold text-center text-yellow-400 mb-8">My Pokedex</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {pokemons.map((item) => (
                        <div key={item.id} className="rounded-lg overflow-hidden shadow-lg bg-gray-800 text-white 
                                                    transition-transform duration-300 hover:scale-105 hover:shadow-yellow-400/50">
                            <div className="bg-gray-200 p-4">
                               <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-contain"/>
                            </div>
                            <div className="p-4">
                                <h3 className="text-2xl font-bold capitalize mb-2">{item.name}</h3>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {item.types.map((type) => (
                                        <span key={type} className={`px-3 py-1 text-xs font-bold rounded-full ${getTypeColor(type)}`}>
                                            {type}
                                        </span>
                                    ))}
                                </div>
                                
                                {/* DESKRIPSI SEKARANG AKAN MUNCUL DENGAN BENAR */}
                                <p className="text-sm text-gray-400 mb-4 h-20 overflow-y-auto">
                                    {item.pokedex?.[0]?.description || "No description available."}
                                </p>

                                {/* ... (Bagian stats tetap sama) */}
                                <div className="space-y-2">
                                    <h4 className="font-bold text-md text-yellow-400">Base Stats</h4>
                                    {exampleStats.map(stat => (
                                        <div key={stat.name} className="flex items-center gap-2">
                                            <span className="w-10 text-xs font-semibold">{stat.name}</span>
                                            <div className="w-full bg-gray-600 rounded-full h-4">
                                                <div className={`${stat.color} h-4 rounded-full text-right pr-2 text-xs font-bold`} style={{ width: `${stat.value}%` }}>
                                                  {stat.value}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
import "./index.css";
import { useEffect } from "react";
import { useState } from "react";
import { PokemonCards } from "./PokemonCads";
export const Pokemon = () => {
    const [pokemon , setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const API = "https://pokeapi.co/api/v2/pokemon?limit=400";
    const fetchPokemon = async () => {
      try{
        const res = await fetch(API);
        const data = await res.json();
        // console.log(data);
        
        const detailedPokemonData = data.results.map(async(curPokemon) => {
            // console.log(curPokemon.url)
            const res= await fetch (curPokemon.url);
            const data = await res.json();
            return data;
        });

        const detailedresponses = await Promise.all(detailedPokemonData);
        console.log(detailedresponses);
        setPokemon(detailedresponses);
        setLoading(false);
      }  catch(err){
        console.error("Error fetching Pokemon data:", err);
        setLoading(false);
        setError(err.message);
      }
    };
    useEffect(() => {
        fetchPokemon();
    },[]);

    //search functionality
    const searchData = pokemon.filter((curPokemon) => 
        curPokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    if(loading) {
        return (
        <div>
            <h2>Loading...</h2>
        </div>);
    }
    if (error) {
        return (
        <div>
            <h2>Error: {error}</h2>
        </div>);
    }
    return  (
        <>
        <section className="container" >
            <header>
                <h1>
                    Lets catch Pokemon!
                </h1>
            </header>
            <div className="pokemon-search">
                <input type="text"
                 placeholder="search Pokemon" 
                 value={search}
                  onChange={(e) => setSearch(e.target.value)}/>
                </div>
                <div>
                <ul className="cards">
                    {
                        // pokemon.map((curPokemon) => {
                        searchData.map((curPokemon) => {
                            return <PokemonCards key={curPokemon.id} pokemondata={curPokemon} />
                        })     
                    }
                </ul>
            </div>
        </section>
        </>
    )
}
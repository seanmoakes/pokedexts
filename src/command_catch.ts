import { State } from "./state.js";
export async function commandCatch(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide name of a pokemon");
  }

  const name = args[0];
  const pokemon = await state.pokeAPI.fetchPokemon(name);

  const chance = Math.random();
  const difficulty = pokemon.base_experience / 1000;

  console.log(`Throwing a Pokeball at ${name}...`);
  if (chance > difficulty) {
    state.pokedex[name] = pokemon;
    console.log(`${name} was caught!`);
  } else {
    console.log(`${name} escaped!`);
  }
}
// name := args[0]
// pokemon, err := cfg.pokeapiClient.GetPokemon(name)
// if err != nil {
// 	return err
// }
//
// res := rand.Intn(pokemon.BaseExperience)
//
// fmt.Printf("Throwing a Pokeball at %s...\n", name)
// if res > 40 {
// 	fmt.Printf("%s escaped!\n", name)
// 	return nil
// }
//
// fmt.Printf("%s was caught!\n", name)
// fmt.Println("You may now inspect it with the inspect command.")

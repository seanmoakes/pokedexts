import { State } from "./state.js";
export async function commandPokedex(state: State, ...args: string[]) {
  console.log(`Your Pokedex:`);
  for (let pokemon in state.pokedex) {
    console.log(`  - ${pokemon}`);
  }
}

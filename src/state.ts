import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { } from "module";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  nextLocationsURL: string;
  prevLocationsURL?: string;
  pokeAPI: PokeAPI;
  pokedex: Record<string, Pokemon>;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number): State {
  const state = {
    rl: createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex > ",
    }),
    commands: getCommands(),
    nextLocationsURL: "",
    pokeAPI: new PokeAPI(cacheInterval),
    pokedex: {},
  };
  return state;
}

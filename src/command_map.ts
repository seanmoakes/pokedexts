import { State } from "./state.js";
export async function commandMap(state: State) {
  const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
  state.prevLocationsURL = locations.previous;
  state.nextLocationsURL = locations.next;
  for (const location of locations.results) {
    console.log(location.name);
  }
}
export async function commandMapB(state: State) {
  if (state.prevLocationsURL === null || state.prevLocationsURL === undefined) {
    console.log("you're on the first page");
    return;
  }
  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  state.prevLocationsURL = locations.previous;
  state.nextLocationsURL = locations.next;
  for (const location of locations.results) {
    console.log(location.name);
  }
}

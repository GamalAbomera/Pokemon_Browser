import HttpClient from "./HttpClient";

class PokemonApi extends HttpClient {
  constructor() {
    super("pokemon");
  }
}
const pokemonApi = new PokemonApi();
export default pokemonApi;

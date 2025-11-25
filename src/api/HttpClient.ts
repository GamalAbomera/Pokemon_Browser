import axios from "axios";

class HttpClient {
  baseUrl = "https://pokeapi.co/api/";
  constructor(resource: string, version: string = "v2") {
    this.baseUrl += `/${version}/${resource}`;
  }

  get<T>(
    params?: Record<string, string | number | null>,
    extra: string = ""
  ): Promise<T> {
    return axios.get(this.baseUrl + extra, { params }).then((res) => res.data);
  }
}

export default HttpClient;

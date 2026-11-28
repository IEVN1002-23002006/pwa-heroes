export interface IHeroes {
  imagen: string;
  nombre: string;
  descripcion: string;
  race: string;
  ki: string;
}

export interface ICharacter {
  image: string;
  name: string;
  description: string;
  race: string;
  ki: string;
}

export interface IApiResponse {
  items: ICharacter[];
}

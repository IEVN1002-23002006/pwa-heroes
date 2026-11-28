
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { IHeroes, IApiResponse } from '../heroes';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {

  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';

  heroes: IHeroes[] = [];

  apiUrl: string =
    'https://dragonball-api.com/api/characters?limit=100';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.obtenerHeroes();
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }

  obtenerHeroes(): void {
    this.http.get<IApiResponse>(this.apiUrl).subscribe({
      next: (data) => {
        this.heroes = data.items.map(heroe => ({
          imagen: heroe.image,
          nombre: heroe.name,
          descripcion: heroe.description,
          race: heroe.race,
          ki: heroe.ki
        }));

        this.cdr.detectChanges();

        console.log(this.heroes);
      },
      error: (error) => {
        console.error('Error al obtener los heroes:', error);
      }
    });
  }
}

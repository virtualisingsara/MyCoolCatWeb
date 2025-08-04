import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CatProps } from '../../models/cat';

@Injectable({
  providedIn: 'root'
})
export class Cats {

  constructor(
    private http:HttpClient // Recurso para hacer requests http
  ) { }

  public getCat(): Observable<CatProps> { // Stream de datos que devolverá un valor en determinado momento
    return this.http.get<CatProps>("https://cataas.com/cat")
  }

  public getCatsByTag(tag: string): Observable<CatProps[]> {
     return this.http.get<CatProps[]>(`https://cataas.com/api/cats?limit=10&skip=0&tags=${tag}`)
  }
}

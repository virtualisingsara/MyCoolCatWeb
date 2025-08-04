import { Component, OnInit } from '@angular/core';
import { Cats } from '../../services/cats/cats';
import { Cat, CatProps } from '../../models/cat';
import { CommonModule } from '@angular/common';
import { CatList } from "../../ui-components/cat-list/cat-list";

@Component({
  selector: 'profile',
  imports: [CommonModule, CatList], // Directivas de Angular (ngIf, ngFor...)
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  standalone: true // Permite comportamiento de módulo en un componente
})
export class Profile implements OnInit {

  cat: Cat | undefined;
  cats: Cat[] | undefined;
  selectedTag: string = "";
  
  constructor(
    private catService:Cats // Referenciar servicios
  ) {

  }

  ngOnInit() { // Funcionalidad ejecutada al iniciar el componente
    this.getCat();
  }

  setSelectedTag(tag: string) {
    this.selectedTag = tag;
    this.catService.getCatsByTag(tag).subscribe((cats: CatProps[]) => { // Utilizar un servicio de get cat
        this.cats = cats?.map((cat) => new Cat(cat));
    })
  }

  getCat() {
     this.catService.getCat().subscribe((cat: CatProps) => { // Utilizar un servicio de get cat
      this.cat = new Cat(cat);
    })
  }

}

import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Cat } from '../../models/cat';
import { CatCard } from "../cat-card/cat-card";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cat-list',
  imports: [CommonModule, CatCard],
  templateUrl: './cat-list.html',
  styleUrl: './cat-list.scss'
})
export class CatList {
  @Input() catList: Cat[] = []; // Directiva de flujo de datos
}

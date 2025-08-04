import { Component, Input } from '@angular/core';
import { Cat } from '../../models/cat';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cat-card',
  imports: [CommonModule],
  templateUrl: './cat-card.html',
  styleUrl: './cat-card.scss'
})
export class CatCard {
  @Input() cat: Cat; // Para declarar variables nulas, poner "strict": false en tsconfig
}

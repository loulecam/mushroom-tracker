import { Component, Input, Output, EventEmitter } from '@angular/core';import { Mushroom } from '../../models/mushroom.model';

@Component({
  selector: 'app-mushroom-card',
  imports: [],
  templateUrl: './mushroom-card.html',
  styleUrl: './mushroom-card.css',
})
export class MushroomCard {

  @Input() mushroom!: Mushroom;
  @Output() delete = new EventEmitter<number>();

  deleteMushroom(): void {
    this.delete.emit(this.mushroom.id!);
  }


}

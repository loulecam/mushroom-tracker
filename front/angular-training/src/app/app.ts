import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MushroomList } from './pages/mushroom-list/mushroom-list';

@Component({
  selector: 'app-root',
  imports: [FormsModule, MushroomList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  
}


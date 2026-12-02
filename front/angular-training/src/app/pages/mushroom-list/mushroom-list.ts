import { Component, OnInit } from '@angular/core';
import { Mushroom } from '../../models/mushroom.model';
import { MushroomService } from '../../services/mushroom.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { signal } from '@angular/core';
import { finalize } from 'rxjs';
import { MushroomCard } from '../../components/mushroom-card/mushroom-card';

@Component({
  selector: 'app-mushroom-list',
  standalone: true,
  imports: [ReactiveFormsModule, MushroomCard],
  templateUrl: './mushroom-list.html',
  styleUrl: './mushroom-list.css',
})
export class MushroomList implements OnInit {
  
  mushrooms = signal<Mushroom[]>([]);  
  errorMessage = signal<string | null>(null);
  isLoading = signal(true);
  form: FormGroup<{
    name: FormControl<string | null>;
    scientificName: FormControl<string | null>;
    description: FormControl<string | null>;
    edibility: FormControl<string | null>;
    season: FormControl<string | null>;
  }>;

  constructor(private mushroomService: MushroomService, 
              private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      name: [''],
      scientificName: [''],
      description: [''],
      edibility: ['UNKNOWN'],
      season: ['AUTUMN']
    });
  }
  
  ngOnInit(): void {
    this.isLoading.set(true);
    this.mushroomService.getAllMushrooms()
    .pipe(
      finalize(() => {
        this.isLoading.set(false);
      })
    )
    .subscribe({
      next: (data) => {
        this.mushrooms.set(data);
        this.errorMessage.set(null);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set('Impossible de récupérer les champignons.');
      }
    });

  }

  deleteMushroom(id : number): void {
    this.mushroomService.deleteMushroom(id);
  }


}

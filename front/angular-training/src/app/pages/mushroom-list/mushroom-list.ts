import { Component, OnInit } from '@angular/core';
import { Mushroom } from '../../models/mushroom.model';
import { MushroomService } from '../../services/mushroom.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-mushroom-list',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mushroom-list.html',
  styleUrl: './mushroom-list.css',
})
export class MushroomList implements OnInit {
  
  mushrooms: Mushroom[] = [];
  errorMessage: string | null = null;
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
    
    this.mushroomService.getAllMushrooms().subscribe({
      next: (data) => {
        this.mushrooms = data;
        this.errorMessage = null;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Impossible de récupérer les champignons.';
      }
    });

  }

  createMushroom(): void {
    if (this.form.invalid) {
      return;
    }

    const newMushroom = this.form.getRawValue() as Mushroom;

    this.mushroomService.createMushroom(newMushroom).subscribe({
      next: (createdMushroom) => {
        this.mushrooms.push(createdMushroom);
        this.form.reset({
          name: '',
          scientificName: '',
          description: '',
          edibility: 'UNKNOWN',
          season: 'AUTUMN'
        });
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Impossible de créer le champignon.';
      }
    });
  }

  
}

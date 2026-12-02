import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

import { MushroomService } from '../../services/mushroom.service';
import { Mushroom } from '../../models/mushroom.model';


@Component({
  selector: 'app-add-mushroom',
  imports: [ReactiveFormsModule],
  templateUrl: './add-mushroom.html',
  styleUrl: './add-mushroom.css',
})
export class AddMushroom {
  
  form: FormGroup<{
    name: FormControl<string | null>;
    scientificName: FormControl<string | null>;
    description: FormControl<string | null>;
    edibility: FormControl<string | null>;
    season: FormControl<string | null>;
  }>;
  errorMessage: string | null = null;


  constructor(
    private mushroomService: MushroomService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      scientificName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)] ],
      description: [''],
      edibility: ['UNKNOWN'],
      season: ['AUTUMN']
    });
  }
  createMushroom(): void {
    if (this.form.invalid) {
      return;
    }

    const newMushroom = this.form.getRawValue() as Mushroom;

    this.mushroomService.createMushroom(newMushroom).subscribe({
      next: (createdMushroom) => {
        this.router.navigate(['/mushrooms']);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Impossible de créer le champignon.';
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);

    return !!field && field.invalid && field.touched;
  }
}

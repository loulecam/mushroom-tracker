import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mushroom } from '../models/mushroom.model';


@Injectable({
  providedIn: 'root',
})
export class MushroomService {
  private apiUrl = 'http://localhost:8080/mushrooms';

  constructor(private http: HttpClient) {}

  getAllMushrooms(): Observable<Mushroom[]> {
    return this.http.get<Mushroom[]>(this.apiUrl);
  }

  createMushroom(mushroom: Mushroom): Observable<Mushroom> {
    return this.http.post<Mushroom>(this.apiUrl, mushroom);
  }

  deleteMushroom(id: number) {
    throw new Error('Method not implemented.');
  }

}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Membre {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
  aVote: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MembreService {
  private readonly apiUrl = 'http://localhost:8080/api/membres';

  constructor(private readonly http: HttpClient) {}

  getMembres(): Observable<Membre[]> {
    return this.http.get<Membre[]>(this.apiUrl);
  }

  voter(id: number): Observable<Membre> {
    return this.http.patch<Membre>(`${this.apiUrl}/${id}/voter`, {});
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Membre, MembreService } from '../services/membre.service';

@Component({
  selector: 'app-membres',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './membres.component.html'
})
export class MembresComponent implements OnInit {
  membres: Membre[] = [];
  errorMessage = '';

  constructor(private readonly membreService: MembreService) {}

  ngOnInit(): void {
    this.membreService.getMembres().subscribe({
      next: (data: Membre[]) => {
        this.membres = data;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger la liste des membres.';
      }
    });
  }

  voter(membre: Membre): void {
    if (membre.aVote) {
      return;
    }

    this.membreService.voter(membre.id).subscribe((updated: Membre) => {
      const index = this.membres.findIndex(item => item.id === updated.id);
      if (index !== -1) {
        this.membres[index] = updated;
      }
    });
  }
}

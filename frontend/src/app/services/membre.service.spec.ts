import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { Membre, MembreService } from './membre.service';

describe('MembreService', () => {
  let service: MembreService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MembreService, provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(MembreService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all membres', () => {
    const mockMembres: Membre[] = [
      { id: 1, nom: 'Dupont', prenom: 'Alice', dateNaissance: '1985-03-12', aVote: false }
    ];

    service.getMembres().subscribe((membres: Membre[]) => {
      expect(membres.length).toBe(1);
      expect(membres[0].nom).toBe('Dupont');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/membres');
    expect(req.request.method).toBe('GET');
    req.flush(mockMembres);
  });

  it('should send PATCH request when voting', () => {
    const mockMembre: Membre = {
      id: 1,
      nom: 'Dupont',
      prenom: 'Alice',
      dateNaissance: '1985-03-12',
      aVote: true
    };

    service.voter(1).subscribe((membre: Membre) => {
      expect(membre.aVote).toBeTrue();
    });

    const req = httpMock.expectOne('http://localhost:8080/api/membres/1/voter');
    expect(req.request.method).toBe('PATCH');
    req.flush(mockMembre);
  });
});

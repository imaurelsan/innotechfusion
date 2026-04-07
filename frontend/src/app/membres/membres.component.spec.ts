import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { MembresComponent } from './membres.component';
import { Membre, MembreService } from '../services/membre.service';

describe('MembresComponent', () => {
  let component: MembresComponent;
  let fixture: ComponentFixture<MembresComponent>;
  let mockMembreService: jasmine.SpyObj<MembreService>;

  const mockMembres: Membre[] = [
    { id: 1, nom: 'Dupont', prenom: 'Alice', dateNaissance: '1985-03-12', aVote: false },
    { id: 2, nom: 'Martin', prenom: 'Bob', dateNaissance: '1990-07-25', aVote: true }
  ];

  beforeEach(async () => {
    mockMembreService = jasmine.createSpyObj('MembreService', ['getMembres', 'voter']);
    mockMembreService.getMembres.and.returnValue(of(mockMembres));

    await TestBed.configureTestingModule({
      imports: [MembresComponent],
      providers: [{ provide: MembreService, useValue: mockMembreService }]
    }).compileComponents();

    fixture = TestBed.createComponent(MembresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load membres on init', () => {
    expect(component.membres.length).toBe(2);
    expect(mockMembreService.getMembres).toHaveBeenCalled();
  });

  it('should call voter service when membre has not voted', () => {
    const membreNonVote = mockMembres[0];
    mockMembreService.voter.and.returnValue(of({ ...membreNonVote, aVote: true }));

    component.voter(membreNonVote);

    expect(mockMembreService.voter).toHaveBeenCalledWith(1);
  });

  it('should not call voter service when membre already voted', () => {
    const membreDejaVote = mockMembres[1];

    component.voter(membreDejaVote);

    expect(mockMembreService.voter).not.toHaveBeenCalled();
  });
});

import { Component } from '@angular/core';
import { MembresComponent } from './membres/membres.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MembresComponent],
  template: '<app-membres></app-membres>'
})
export class AppComponent {}

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MyComponent } from './my-component/my-component';

@Component({
  selector: 'app-root',
  imports: [ MyComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}

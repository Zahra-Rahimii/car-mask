import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestprimengComponent } from '../components/testprimeng/testprimeng.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,TestprimengComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mask';
}

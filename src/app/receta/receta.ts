import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-receta',
  imports: [FormsModule, RouterLink],
  templateUrl: './receta.html',
  styleUrl: './receta.css',
})
export class Receta {

  fechaActual: string = new Date().toISOString().split('T')[0];
  
}

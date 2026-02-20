import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-expediente',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './expediente.html',
  styleUrls: ['./expediente.css']
})
export class ExpedienteComponent {

  seccionActiva: 'historial' | 'compras' | 'estado' = 'historial';

  cambiarSeccion(seccion: 'historial' | 'compras' | 'estado') {
    this.seccionActiva = seccion;
  }

}

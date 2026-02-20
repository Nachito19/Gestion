import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-caja',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja {

  constructor(private router: Router) {}

  registrarAbono() {
    this.router.navigate(['/ticket']);
  }

}

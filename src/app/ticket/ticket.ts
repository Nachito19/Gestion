import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-ticket',
  imports: [RouterLink],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})

export class Ticket {
}

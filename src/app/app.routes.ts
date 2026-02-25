import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Register } from './register/register';
import { ExpedienteComponent } from './expediente/expediente';
import { Receta } from './receta/receta';
import { Venta } from './venta/venta';
import { Pago } from './pago/pago';
import { Caja } from './caja/caja';
import { Ticket } from './ticket/ticket';
import { Clientes } from './clientes/clientes';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'register', component: Register},
  { path: 'dashboard', component: Dashboard },
  { path: 'expediente', component: ExpedienteComponent},
  { path: 'receta', component: Receta },
  { path: 'venta', component: Venta },
  { path: 'pago', component: Pago },
  { path: 'caja', component: Caja },
  { path: 'ticket', component: Ticket },
  { path: 'clientes', component: Clientes },
  

];
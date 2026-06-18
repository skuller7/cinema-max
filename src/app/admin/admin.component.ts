import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  halls: any[] = [];
  customers: any[] = [];
  projections: any[] = [];
  tickets: any[] = [];

  newHall = { name: '', capacity: 0 };
  newCustomer = { firstName: '', lastName: '', email: '', phone: '', umcn: '', taxId: '' };
  newProjection = { movieId: '', time: '', hall: { id: 0 } };
  newTicket = { uuid: crypto.randomUUID(), customer: { id: 0 }, projection: { id: 0 }, seat: 0, paid: false };

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadAll(); }

  loadAll() {
    this.api.getHalls().subscribe(d => this.halls = d);
    this.api.getCustomers().subscribe(d => this.customers = d);
    this.api.getProjections().subscribe(d => this.projections = d);
    this.api.getTickets().subscribe(d => this.tickets = d);
  }

  addHall() { this.api.createHall(this.newHall).subscribe(() => { this.newHall = { name: '', capacity: 0 }; this.loadAll(); }); }
  deleteHall(id: number) { this.api.deleteHall(id).subscribe(() => this.loadAll()); }

  addCustomer() { this.api.createCustomer(this.newCustomer).subscribe(() => { this.newCustomer = { firstName: '', lastName: '', email: '', phone: '', umcn: '', taxId: '' }; this.loadAll(); }); }
  deleteCustomer(id: number) { this.api.deleteCustomer(id).subscribe(() => this.loadAll()); }

  addProjection() { this.api.createProjection(this.newProjection).subscribe(() => { this.newProjection = { movieId: '', time: '', hall: { id: 0 } }; this.loadAll(); }); }
  deleteProjection(id: number) { this.api.deleteProjection(id).subscribe(() => this.loadAll()); }

  addTicket() { this.api.createTicket(this.newTicket).subscribe(() => { this.newTicket = { uuid: crypto.randomUUID(), customer: { id: 0 }, projection: { id: 0 }, seat: 0, paid: false }; this.loadAll(); }); }
  deleteTicket(id: number) { this.api.deleteTicket(id).subscribe(() => this.loadAll()); }
}

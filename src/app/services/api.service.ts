import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Hall
  getHalls() { return this.http.get<any[]>(`${this.base}/hall`); }
  createHall(data: any) { return this.http.post(`${this.base}/hall`, data); }
  updateHall(id: number, data: any) { return this.http.put(`${this.base}/hall/${id}`, data); }
  deleteHall(id: number) { return this.http.delete(`${this.base}/hall/${id}`); }

  // Customer
  getCustomers() { return this.http.get<any[]>(`${this.base}/customer`); }
  createCustomer(data: any) { return this.http.post(`${this.base}/customer`, data); }
  updateCustomer(id: number, data: any) { return this.http.put(`${this.base}/customer/${id}`, data); }
  deleteCustomer(id: number) { return this.http.delete(`${this.base}/customer/${id}`); }

  // Projection
  getProjections() { return this.http.get<any[]>(`${this.base}/projection`); }
  createProjection(data: any) { return this.http.post(`${this.base}/projection`, data); }
  updateProjection(id: number, data: any) { return this.http.put(`${this.base}/projection/${id}`, data); }
  deleteProjection(id: number) { return this.http.delete(`${this.base}/projection/${id}`); }

  // User
  registerUser(data: any) { return this.http.post(`${this.base}/user`, data); }
  getUsers() { return this.http.get<any[]>(`${this.base}/user`); }

  // Ticket
  getTickets() { return this.http.get<any[]>(`${this.base}/ticket`); }
  createTicket(data: any) { return this.http.post(`${this.base}/ticket`, data); }
  deleteTicket(id: number) { return this.http.delete(`${this.base}/ticket/${id}`); }
}

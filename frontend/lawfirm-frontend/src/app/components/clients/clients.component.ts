import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../../services/client.service';
import { AuthService } from '../../services/auth.service';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css']
})
export class ClientsComponent implements OnInit {
  clients: Client[] = [];
  showForm = false;
  editingClient: Client | null = null;
  searchTerm = '';
  
  newClient: Client = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  };

  constructor(
    private clientService: ClientService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAllClients().subscribe(clients => {
      this.clients = clients;
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.editingClient = null;
    this.resetForm();
  }

  editClient(client: Client): void {
    this.showForm = true;
    this.editingClient = client;
    this.newClient = { ...client };
  }

  saveClient(): void {
    if (this.editingClient) {
      this.clientService.updateClient(this.editingClient.id!, this.newClient).subscribe(() => {
        this.loadClients();
        this.cancelForm();
      });
    } else {
      this.clientService.createClient(this.newClient).subscribe(() => {
        this.loadClients();
        this.cancelForm();
      });
    }
  }

  deleteClient(id: number): void {
    if (confirm('Are you sure you want to delete this client?')) {
      this.clientService.deleteClient(id).subscribe(() => {
        this.loadClients();
      });
    }
  }

  searchClients(): void {
    if (this.searchTerm.trim()) {
      this.clientService.searchClients(this.searchTerm).subscribe(clients => {
        this.clients = clients;
      });
    } else {
      this.loadClients();
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingClient = null;
    this.resetForm();
  }

  resetForm(): void {
    this.newClient = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    };
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  canEdit(): boolean {
    const role = this.authService.getRole();
    return role === 'ADMIN' || role === 'STAFF';
  }

  canDelete(): boolean {
    return this.authService.getRole() === 'ADMIN';
  }
}
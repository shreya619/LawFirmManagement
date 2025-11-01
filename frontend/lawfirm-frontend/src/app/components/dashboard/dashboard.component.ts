import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import { AuthService } from '../../services/auth.service';
import { Case } from '../../models/case.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  metrics: any = {};
  recentCases: Case[] = [];
  username: string = '';
  role: string = '';

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username') || '';
    this.role = localStorage.getItem('role') || '';
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.dashboardService.getDashboardMetrics().subscribe(data => {
      this.metrics = data;
    });

    this.dashboardService.getRecentCases().subscribe(cases => {
      this.recentCases = cases;
    });
  }

  navigateToClients(): void {
    this.router.navigate(['/clients']);
  }

  navigateToCases(): void {
    this.router.navigate(['/cases']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
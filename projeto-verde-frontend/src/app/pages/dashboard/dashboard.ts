import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { FarmResponse } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {

  farms: FarmResponse[] = [];
  producerName = '';
  loading = true;
  errorMessage = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const producerId = this.auth.producerId;
    if (producerId === null) {
      this.router.navigate(['/login']);
      return;
    }

    this.producerName = this.auth.producerName;

    this.api.getFarmsByProducer(producerId).subscribe({
      next: (farms) => { this.farms = farms; this.loading = false; },
      error: () => { this.errorMessage = 'Erro ao carregar propriedades.'; this.loading = false; }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  goToFarm(farm: FarmResponse): void {
    this.router.navigate(['/fazenda', farm.id]);
  }

  addFarm(): void {
    this.router.navigate(['/propriedade']);
  }

  getCropEmoji(crop: string): string {
    const c = crop.toLowerCase();
    if (c.includes('caf'))   return '☕';
    if (c.includes('tomate')) return '🍅';
    if (c.includes('cacau'))  return '🍫';
    if (c.includes('milho'))  return '🌽';
    if (c.includes('soja'))   return '🌿';
    return '🌱';
  }
}

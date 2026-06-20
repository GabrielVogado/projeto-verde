import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { FarmResponse } from '../../models/models';

interface MenuItem {
  icon: string;
  title: string;
  description: string;
  route: string;
  color: string;
}

@Component({
  selector: 'app-farm-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './farm-panel.html',
  styleUrl: './farm-panel.scss'
})
export class FarmPanelComponent implements OnInit {

  farm: FarmResponse | null = null;
  farmId!: number;
  loading = true;

  readonly menuItems: MenuItem[] = [
    {
      icon: '📋',
      title: 'Diário de Manejo',
      description: 'Registre ações da lavoura',
      route: 'diario',
      color: '#2e7d32'
    },
    {
      icon: '📦',
      title: 'Fechar Lote',
      description: 'Gerar QR Code de rastreabilidade',
      route: 'fechar-lote',
      color: '#1565c0'
    },
    {
      icon: '📊',
      title: 'Histórico de Rastreabilidade',
      description: 'Todos os lotes fechados com filtros por data',
      route: 'historico',
      color: '#6a1b9a'
    },
    {
      icon: '🔲',
      title: 'Central de QR Codes',
      description: 'Grid dos QR Codes ativos e impressão em lote',
      route: 'qrcodes',
      color: '#e65100'
    },
    {
      icon: '🗺️',
      title: 'Jornada do Produto',
      description: 'Timeline completa para auditoria interna',
      route: 'jornada',
      color: '#00695c'
    }
  ];

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.api.getFarmById(this.farmId).subscribe({
      next: (f) => { this.farm = f; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  navigate(menuRoute: string): void {
    switch (menuRoute) {
      case 'diario':      this.router.navigate(['/diario', this.farmId]);           break;
      case 'fechar-lote': this.router.navigate(['/lotes/fechar', this.farmId]);     break;
      case 'historico':   this.router.navigate(['/fazenda', this.farmId, 'historico']); break;
      case 'qrcodes':     this.router.navigate(['/fazenda', this.farmId, 'qrcodes']);   break;
      case 'jornada':     this.router.navigate(['/fazenda', this.farmId, 'jornada']);   break;
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}

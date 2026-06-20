import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { BatchSummaryResponse } from '../../models/models';

@Component({
  selector: 'app-batch-history',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './batch-history.html',
  styleUrl: './batch-history.scss'
})
export class BatchHistoryComponent implements OnInit {

  farmId!: number;
  batches: BatchSummaryResponse[] = [];
  loading = false;
  errorMessage = '';

  // Filtros de data
  filterFrom = '';
  filterTo   = '';

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.errorMessage = '';
    this.api.getBatchHistory(
      this.farmId,
      this.filterFrom || undefined,
      this.filterTo   || undefined
    ).subscribe({
      next: (data) => { this.batches = data; this.loading = false; },
      error: () => { this.errorMessage = 'Erro ao carregar historico.'; this.loading = false; }
    });
  }

  clearFilters(): void {
    this.filterFrom = '';
    this.filterTo   = '';
    this.loadHistory();
  }

  viewPublic(publicId: string): void {
    this.router.navigate(['/lote', publicId]);
  }

  getQrUrl(publicId: string): string {
    const url = `${window.location.origin}/lote/${publicId}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(url)}`;
  }

  goBack(): void {
    this.router.navigate(['/fazenda', this.farmId]);
  }
}

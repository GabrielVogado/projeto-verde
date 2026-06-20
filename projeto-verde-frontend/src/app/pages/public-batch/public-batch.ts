import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api';
import { BatchResponse } from '../../models/models';

@Component({
  selector: 'app-public-batch',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './public-batch.html',
  styleUrl: './public-batch.scss'
})
export class PublicBatchComponent implements OnInit {

  batch: BatchResponse | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private api: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const uuid = this.route.snapshot.paramMap.get('uuid')!;
    this.api.getBatchByPublicId(uuid).subscribe({
      next: (data) => {
        this.batch = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Lote não encontrado ou código inválido.';
        this.loading = false;
      }
    });
  }

  getActivityIcon(type: string): string {
    const icons: Record<string, string> = {
      PLANTIO:  '🌱',
      INSUMO:   '🧪',
      COLHEITA: '🌾',
    };
    return icons[type] ?? '📋';
  }

  getActivityColor(type: string): string {
    const colors: Record<string, string> = {
      PLANTIO:  '#2d7a3a',
      INSUMO:   '#c97d0e',
      COLHEITA: '#7a5c2d',
    };
    return colors[type] ?? '#555';
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { JourneyItemResponse } from '../../models/models';

type FilterMode = 'all' | 'linked' | 'unlinked';

@Component({
  selector: 'app-journey',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './journey.html',
  styleUrl: './journey.scss'
})
export class JourneyComponent implements OnInit {

  farmId!: number;
  allItems: JourneyItemResponse[] = [];
  filteredItems: JourneyItemResponse[] = [];
  loading = true;
  errorMessage = '';
  filterMode: FilterMode = 'all';

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.api.getJourney(this.farmId).subscribe({
      next: (items) => {
        this.allItems = items;
        this.applyFilter('all');
        this.loading = false;
      },
      error: () => { this.errorMessage = 'Erro ao carregar jornada.'; this.loading = false; }
    });
  }

  applyFilter(mode: FilterMode): void {
    this.filterMode = mode;
    this.filteredItems = mode === 'all'      ? this.allItems
                       : mode === 'linked'   ? this.allItems.filter(i => i.linked)
                       : this.allItems.filter(i => !i.linked);
  }

  get linkedCount(): number   { return this.allItems.filter(i => i.linked).length; }
  get unlinkedCount(): number { return this.allItems.filter(i => !i.linked).length; }

  getActivityIcon(type: string): string {
    return ({ PLANTIO: '🌱', INSUMO: '🧪', COLHEITA: '🌾' } as any)[type] ?? '📋';
  }

  getActivityColor(type: string): string {
    return ({ PLANTIO: '#2d7a3a', INSUMO: '#c97d0e', COLHEITA: '#7a5c2d' } as any)[type] ?? '#555';
  }

  viewBatch(publicId: string): void {
    this.router.navigate(['/lote', publicId]);
  }

  goBack(): void {
    this.router.navigate(['/fazenda', this.farmId]);
  }
}

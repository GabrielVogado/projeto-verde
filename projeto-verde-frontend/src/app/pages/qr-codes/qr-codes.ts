import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { BatchSummaryResponse } from '../../models/models';

interface QrItem extends BatchSummaryResponse {
  selected: boolean;
  qrUrl: string;
  publicUrl: string;
}

@Component({
  selector: 'app-qr-codes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qr-codes.html',
  styleUrl: './qr-codes.scss'
})
export class QrCodesComponent implements OnInit {

  farmId!: number;
  items: QrItem[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.api.getBatchHistory(this.farmId).subscribe({
      next: (batches) => {
        this.items = batches.map(b => ({
          ...b,
          selected: false,
          publicUrl: `${window.location.origin}/lote/${b.publicId}`,
          qrUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`${window.location.origin}/lote/${b.publicId}`)}`
        }));
        this.loading = false;
      },
      error: () => { this.errorMessage = 'Erro ao carregar QR Codes.'; this.loading = false; }
    });
  }

  toggleSelect(item: QrItem): void {
    item.selected = !item.selected;
  }

  selectAll(): void {
    const allSelected = this.items.every(i => i.selected);
    this.items.forEach(i => i.selected = !allSelected);
  }

  get selectedItems(): QrItem[] {
    return this.items.filter(i => i.selected);
  }

  get allSelected(): boolean {
    return this.items.length > 0 && this.items.every(i => i.selected);
  }

  printSelected(): void {
    if (this.selectedItems.length === 0) {
      this.items.forEach(i => i.selected = true);
    }
    setTimeout(() => window.print(), 100);
  }

  viewPublic(publicId: string): void {
    this.router.navigate(['/lote', publicId]);
  }

  copyLink(url: string): void {
    navigator.clipboard?.writeText(url);
  }

  goBack(): void {
    this.router.navigate(['/fazenda', this.farmId]);
  }
}

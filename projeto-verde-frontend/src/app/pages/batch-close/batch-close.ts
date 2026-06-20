import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { LogActivity, BatchResponse } from '../../models/models';

interface SelectableActivity extends LogActivity {
  selected: boolean;
}

@Component({
  selector: 'app-batch-close',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './batch-close.html',
  styleUrl: './batch-close.scss'
})
export class BatchCloseComponent implements OnInit {

  farmId!: number;
  activities: SelectableActivity[] = [];
  batchLabel = '';
  loading = false;
  saving = false;
  errorMessage = '';

  /** Resultado após fechar o lote */
  createdBatch: BatchResponse | null = null;

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.loadUnassigned();
  }

  loadUnassigned(): void {
    this.loading = true;
    this.api.getUnassignedActivities(this.farmId).subscribe({
      next: (data) => {
        this.activities = data.map(a => ({ ...a, selected: false }));
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Erro ao carregar atividades.';
        this.loading = false;
      }
    });
  }

  get selectedIds(): number[] {
    return this.activities.filter(a => a.selected).map(a => a.id!);
  }

  closeBatch(): void {
    if (this.selectedIds.length === 0) {
      this.errorMessage = 'Selecione ao menos uma atividade para o lote.';
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    this.api.closeBatch({
      farmId: this.farmId,
      activityIds: this.selectedIds,
      label: this.batchLabel
    }).subscribe({
      next: (batch) => {
        this.createdBatch = batch;
        this.saving = false;
      },
      error: () => {
        this.errorMessage = 'Erro ao fechar o lote. Tente novamente.';
        this.saving = false;
      }
    });
  }

  get qrCodeUrl(): string {
    if (!this.createdBatch) return '';
    const publicUrl = `${window.location.origin}/lote/${this.createdBatch.publicId}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(publicUrl)}`;
  }

  printLabel(): void {
    window.print();
  }

  viewPublicPage(): void {
    this.router.navigate(['/lote', this.createdBatch!.publicId]);
  }
}

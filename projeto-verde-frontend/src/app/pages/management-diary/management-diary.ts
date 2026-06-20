import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { LogActivity, ActivityType } from '../../models/models';

@Component({
  selector: 'app-management-diary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './management-diary.html',
  styleUrl: './management-diary.scss'
})
export class ManagementDiaryComponent implements OnInit {

  farmId!: number;
  activities: LogActivity[] = [];
  showForm = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  newActivity: Partial<LogActivity> & { farmId?: number } = {
    activityType: 'PLANTIO',
    description: ''
  };

  readonly activityTypes: { value: ActivityType; label: string }[] = [
    { value: 'PLANTIO',  label: '🌱 Plantio' },
    { value: 'INSUMO',   label: '🧪 Aplicação de Insumo' },
    { value: 'COLHEITA', label: '🌾 Colheita' },
  ];

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.farmId = Number(this.route.snapshot.paramMap.get('farmId'));
    this.loadActivities();
  }

  loadActivities(): void {
    this.api.getAllActivities(this.farmId).subscribe({
      next: (data) => this.activities = data.reverse(), // mais recente primeiro
      error: () => this.errorMessage = 'Erro ao carregar atividades.'
    });
  }

  openForm(): void {
    this.showForm = true;
    this.newActivity = { activityType: 'PLANTIO', description: '' };
    this.successMessage = '';
    this.errorMessage = '';
  }

  registerActivity(): void {
    if (!this.newActivity.description?.trim()) {
      this.errorMessage = 'Descrição é obrigatória.';
      return;
    }
    this.saving = true;
    this.api.registerActivity({
      activityType: this.newActivity.activityType!,
      description: this.newActivity.description!,
      farmId: this.farmId
    }).subscribe({
      next: () => {
        this.successMessage = 'Manejo registrado com sucesso! ✅';
        this.showForm = false;
        this.saving = false;
        this.loadActivities();
      },
      error: () => {
        this.errorMessage = 'Erro ao registrar. Tente novamente.';
        this.saving = false;
      }
    });
  }

  goToBatchClose(): void {
    this.router.navigate(['/lotes/fechar', this.farmId]);
  }
}

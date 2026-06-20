import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { Farm } from '../../models/models';

@Component({
  selector: 'app-farm-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './farm-register.html',
  styleUrl: './farm-register.scss'
})
export class FarmRegisterComponent implements OnInit {

  farm: Farm = {
    name: '',
    location: '',
    mainCrop: '',
    producerId: 0
  };

  locating = false;
  saving = false;
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    // Busca o primeiro produtor cadastrado (produtor demo criado pelo DataInitializer)
    this.api.getProducers().subscribe({
      next: (producers) => {
        if (producers && producers.length > 0) {
          this.farm.producerId = producers[0].id;
        } else {
          this.errorMessage = 'Nenhum produtor encontrado no servidor.';
        }
      },
      error: () => {
        this.errorMessage = 'Não foi possível conectar ao servidor. Verifique se o back-end está rodando.';
      }
    });
  }

  useCurrentLocation(): void {
    if (!navigator.geolocation) {
      this.errorMessage = 'Geolocalização não é suportada neste dispositivo.';
      return;
    }
    this.locating = true;
    this.errorMessage = '';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.farm.latitude = position.coords.latitude;
        this.farm.longitude = position.coords.longitude;
        this.farm.location = `Lat: ${this.farm.latitude.toFixed(5)}, Lng: ${this.farm.longitude.toFixed(5)}`;
        this.locating = false;
      },
      () => {
        this.errorMessage = 'Não foi possível obter a localização. Verifique as permissões.';
        this.locating = false;
      }
    );
  }

  saveFarm(): void {
    if (!this.farm.name || !this.farm.mainCrop) {
      this.errorMessage = 'Preencha o nome da fazenda e a cultura principal.';
      return;
    }
    if (!this.farm.producerId) {
      this.errorMessage = 'Produtor não carregado. Recarregue a página.';
      return;
    }
    this.saving = true;
    this.errorMessage = '';

    this.api.createFarm(this.farm).subscribe({
      next: (saved) => {
        this.successMessage = `Fazenda "${saved.name}" cadastrada com sucesso!`;
        this.saving = false;
        setTimeout(() => this.router.navigate(['/diario', saved.id]), 1500);
      },
      error: (err) => {
        this.errorMessage = `Erro ao salvar: ${err?.error?.error || err?.message || 'Verifique sua conexão.'}`;
        this.saving = false;
      }
    });
  }
}

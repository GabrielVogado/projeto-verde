import { Routes } from '@angular/router';
import { LoginComponent }           from './pages/login/login';
import { FarmRegisterComponent }   from './pages/farm-register/farm-register';
import { ManagementDiaryComponent } from './pages/management-diary/management-diary';
import { BatchCloseComponent }      from './pages/batch-close/batch-close';
import { PublicBatchComponent }     from './pages/public-batch/public-batch';
import { DashboardComponent }       from './pages/dashboard/dashboard';
import { FarmPanelComponent }       from './pages/farm-panel/farm-panel';
import { BatchHistoryComponent }    from './pages/batch-history/batch-history';
import { QrCodesComponent }         from './pages/qr-codes/qr-codes';
import { JourneyComponent }         from './pages/journey/journey';
import { authGuard }                from './guards/auth-guard';

export const routes: Routes = [
  // ─── Autenticação — pública ──────────────────────────────────────────────
  { path: 'login',       component: LoginComponent },

  // ─── Painel de Controle ──────────────────────────────────────────────────
  { path: '',            redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard',   component: DashboardComponent, canActivate: [authGuard] },

  // ─── Menu da Propriedade ─────────────────────────────────────────────────
  { path: 'fazenda/:farmId',              component: FarmPanelComponent,    canActivate: [authGuard] },
  { path: 'fazenda/:farmId/historico',    component: BatchHistoryComponent, canActivate: [authGuard] },
  { path: 'fazenda/:farmId/qrcodes',      component: QrCodesComponent,      canActivate: [authGuard] },
  { path: 'fazenda/:farmId/jornada',      component: JourneyComponent,      canActivate: [authGuard] },

  // ─── Fluxo do Produtor ───────────────────────────────────────────────────
  { path: 'propriedade',             component: FarmRegisterComponent,    canActivate: [authGuard] },
  { path: 'diario/:farmId',          component: ManagementDiaryComponent, canActivate: [authGuard] },
  { path: 'lotes/fechar/:farmId',    component: BatchCloseComponent,      canActivate: [authGuard] },

  // ─── Portal Público — NÃO exige autenticação ─────────────────────────────
  { path: 'lote/:uuid',              component: PublicBatchComponent },

  { path: '**', redirectTo: 'dashboard' },
];

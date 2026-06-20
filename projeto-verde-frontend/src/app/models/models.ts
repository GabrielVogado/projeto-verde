// src/app/models/models.ts

export type ActivityType = 'PLANTIO' | 'INSUMO' | 'COLHEITA';

// ─── Produtor ──────────────────────────────────────────────────────────────
export interface Producer {
  id: number;
  name: string;
  email: string;
}

// ─── Autenticação ────────────────────────────────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  producerId: number;
  name: string;
  email: string;
}

// ─── Fazenda ───────────────────────────────────────────────────────────────
export interface Farm {
  id?: number;
  name: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  mainCrop: string;
  photoUrl?: string;
  producerId: number;
}

/** DTO de resposta da fazenda com contadores (usado no Dashboard) */
export interface FarmResponse {
  id: number;
  name: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  mainCrop: string;
  photoUrl?: string;
  totalActivities: number;
  totalBatches: number;
}

// ─── Diário de Manejo ─────────────────────────────────────────────────────
export interface LogActivity {
  id?: number;
  activityType: ActivityType;
  activityTypeLabel?: string;
  description: string;
  registeredAt?: string;
  farmId?: number;
}

// ─── Lotes ────────────────────────────────────────────────────────────────
export interface CreateBatchRequest {
  farmId: number;
  activityIds: number[];
  label?: string;
}

export interface BatchResponse {
  id: number;
  publicId: string;
  label?: string;
  closedAt: string;
  farm: FarmSummary;
  activities: LogActivityResponse[];
}

/** Resumo de lote para a tabela do Histórico de Rastreabilidade */
export interface BatchSummaryResponse {
  id: number;
  publicId: string;
  label?: string;
  closedAt: string;
  activityCount: number;
  farmName: string;
}

export interface FarmSummary {
  name: string;
  location?: string;
  mainCrop: string;
  photoUrl?: string;
}

export interface LogActivityResponse {
  id: number;
  activityType: ActivityType;
  activityTypeLabel: string;
  description: string;
  registeredAt: string;
}

// ─── Jornada do Produto ───────────────────────────────────────────────────
export interface JourneyItemResponse {
  id: number;
  activityType: ActivityType;
  activityTypeLabel: string;
  description: string;
  registeredAt: string;
  batchId?: number;
  batchPublicId?: string;
  batchLabel?: string;
  linked: boolean;
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Farm, FarmResponse, LogActivity, CreateBatchRequest,
  BatchResponse, BatchSummaryResponse, JourneyItemResponse,
  LoginRequest, LoginResponse
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private readonly base = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  // ─── Autenticação ──────────────────────────────────────────────────────────────

  /** POST /api/auth/login — valida e-mail + senha do produtor. */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/auth/login`, credentials);
  }

  // ─── Produtores ──────────────────────────────────────────────────────────────

  getProducers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/producers`);
  }

  // ─── Fazendas ────────────────────────────────────────────────────────────────

  createFarm(farm: Farm): Observable<Farm> {
    return this.http.post<Farm>(`${this.base}/farms`, farm);
  }

  /** GET /api/farms?producerId=X — usado no Dashboard */
  getFarmsByProducer(producerId: number): Observable<FarmResponse[]> {
    return this.http.get<FarmResponse[]>(`${this.base}/farms`, {
      params: new HttpParams().set('producerId', producerId)
    });
  }

  getFarmById(id: number): Observable<FarmResponse> {
    return this.http.get<FarmResponse>(`${this.base}/farms/${id}`);
  }

  // ─── Diário de Manejo ────────────────────────────────────────────────────────

  registerActivity(activity: LogActivity & { farmId: number }): Observable<LogActivity> {
    return this.http.post<LogActivity>(`${this.base}/activities`, activity);
  }

  getUnassignedActivities(farmId: number): Observable<LogActivity[]> {
    return this.http.get<LogActivity[]>(`${this.base}/activities/farm/${farmId}/unassigned`);
  }

  getAllActivities(farmId: number): Observable<LogActivity[]> {
    return this.http.get<LogActivity[]>(`${this.base}/activities/farm/${farmId}`);
  }

  // ─── Lotes ───────────────────────────────────────────────────────────────────

  closeBatch(request: CreateBatchRequest): Observable<BatchResponse> {
    return this.http.post<BatchResponse>(`${this.base}/batches`, request);
  }

  getBatchByPublicId(publicId: string): Observable<BatchResponse> {
    return this.http.get<BatchResponse>(`${this.base}/batches/public/${publicId}`);
  }

  // ─── Histórico de Rastreabilidade ────────────────────────────────────────────

  /** GET /api/farms/{farmId}/batches — com filtros opcionais de data */
  getBatchHistory(farmId: number, from?: string, to?: string): Observable<BatchSummaryResponse[]> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to)   params = params.set('to', to);
    return this.http.get<BatchSummaryResponse[]>(`${this.base}/farms/${farmId}/batches`, { params });
  }

  // ─── Jornada do Produto ──────────────────────────────────────────────────────

  /** GET /api/farms/{farmId}/journey — timeline completa para auditoria */
  getJourney(farmId: number): Observable<JourneyItemResponse[]> {
    return this.http.get<JourneyItemResponse[]>(`${this.base}/farms/${farmId}/journey`);
  }
}

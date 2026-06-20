import { Injectable } from '@angular/core';
import { LoginResponse } from '../models/models';

/**
 * Sessão do produtor logado (MVP, sem JWT).
 *
 * Persiste o produtor autenticado no localStorage para que o producerId
 * deixe de ser hardcoded (=1) nos componentes. Quando o backend ganhar
 * Spring Security + JWT, basta trocar o armazenamento por um token.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly storageKey = 'pv_producer';

  /** Salva o produtor retornado pelo login. */
  setSession(producer: LoginResponse): void {
    localStorage.setItem(this.storageKey, JSON.stringify(producer));
  }

  /** Produtor logado, ou null se não houver sessão. */
  get producer(): LoginResponse | null {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) as LoginResponse : null;
  }

  /** ID do produtor logado (ou null). Usado nas chamadas à API. */
  get producerId(): number | null {
    return this.producer?.producerId ?? null;
  }

  get producerName(): string {
    return this.producer?.name ?? '';
  }

  isLoggedIn(): boolean {
    return this.producer !== null;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../services/auth';

interface NavLink {
  icon: string;
  label: string;
  path: string;   // rota resolvida (já com farmId quando aplicável)
}

interface NavTab {
  icon: string;
  label: string;
  path?: string;   // ausente quando a aba apenas abre o menu
  menu?: boolean;  // true => aba "Menu" (abre o drawer)
}

/**
 * Menu de navegação global do sistema.
 *
 * Renderizado uma única vez no app.html (nível raiz), aparece como um botão
 * flutuante (☰) em todas as telas autenticadas e abre um drawer lateral com:
 *  - rotas globais (Painel, Nova Propriedade);
 *  - rotas da propriedade atual quando a URL tem um farmId no contexto;
 *  - "Voltar" (history) e "Sair".
 *
 * Fica oculto na tela de login e no portal público (/lote/:uuid).
 */
@Component({
  selector: 'app-nav-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav-menu.html',
  styleUrl: './nav-menu.scss'
})
export class NavMenuComponent implements OnInit {

  open = false;
  currentUrl = '';
  private farmId: number | null = null;

  constructor(
    private router: Router,
    private location: Location,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.updateContext(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateContext(e.urlAfterRedirects);
        this.open = false; // fecha o menu ao trocar de rota
      });
  }

  /** O menu só aparece quando há sessão e a rota não é pública. */
  get visible(): boolean {
    const hidden = this.currentUrl.startsWith('/login') || this.currentUrl.startsWith('/lote/');
    return this.auth.isLoggedIn() && !hidden;
  }

  get producerName(): string {
    return this.auth.producerName;
  }

  /** Links sempre disponíveis. */
  get globalLinks(): NavLink[] {
    return [
      { icon: '🏠', label: 'Painel de Controle', path: '/dashboard' },
      { icon: '🌱', label: 'Nova Propriedade',   path: '/propriedade' }
    ];
  }

  /** Links da propriedade atual — só quando há um farmId no contexto da URL. */
  get farmLinks(): NavLink[] {
    if (this.farmId === null) return [];
    const id = this.farmId;
    return [
      { icon: '🏡', label: 'Painel da Fazenda',  path: `/fazenda/${id}` },
      { icon: '📋', label: 'Diário de Manejo',   path: `/diario/${id}` },
      { icon: '📦', label: 'Fechar Lote',        path: `/lotes/fechar/${id}` },
      { icon: '📊', label: 'Histórico',          path: `/fazenda/${id}/historico` },
      { icon: '🔲', label: 'Central de QR Codes', path: `/fazenda/${id}/qrcodes` },
      { icon: '🗺️', label: 'Jornada do Produto', path: `/fazenda/${id}/jornada` }
    ];
  }

  /**
   * Abas da barra inferior fixa. Contextuais ao farmId; a última abre o drawer.
   */
  get bottomTabs(): NavTab[] {
    const tabs: NavTab[] = [{ icon: '🏠', label: 'Painel', path: '/dashboard' }];
    if (this.farmId !== null) {
      const id = this.farmId;
      tabs.push({ icon: '🏡', label: 'Fazenda', path: `/fazenda/${id}` });
      tabs.push({ icon: '📋', label: 'Diário',  path: `/diario/${id}` });
      tabs.push({ icon: '📦', label: 'Lote',    path: `/lotes/fechar/${id}` });
    } else {
      tabs.push({ icon: '🌱', label: 'Nova', path: '/propriedade' });
    }
    tabs.push({ icon: '☰', label: 'Menu', menu: true });
    return tabs;
  }

  toggle(): void {
    this.open = !this.open;
  }

  close(): void {
    this.open = false;
  }

  /** Navegação via router (SPA): preserva o que já foi salvo no backend. */
  go(path?: string): void {
    if (!path) return;
    this.close();
    this.router.navigateByUrl(path);
  }

  /** Clique numa aba da barra inferior. */
  onTab(tab: NavTab): void {
    if (tab.menu) {
      this.toggle();
    } else {
      this.go(tab.path);
    }
  }

  isActive(path: string): boolean {
    return this.currentUrl === path;
  }

  /** Aba ativa: rota exata ou uma sub-rota dela (ex.: /fazenda/1/historico). */
  isTabActive(path?: string): boolean {
    if (!path) return false;
    return this.currentUrl === path || this.currentUrl.startsWith(path + '/');
  }

  /** Volta para a tela anterior pelo histórico do browser. */
  back(): void {
    this.close();
    this.location.back();
  }

  logout(): void {
    this.close();
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  /** Extrai o farmId da URL atual (rotas /fazenda/:id, /diario/:id, /lotes/fechar/:id). */
  private updateContext(url: string): void {
    this.currentUrl = (url || '').split('?')[0];
    const match = this.currentUrl.match(/\/(?:fazenda|diario)\/(\d+)|\/lotes\/fechar\/(\d+)/);
    const id = match ? (match[1] ?? match[2]) : null;
    this.farmId = id ? Number(id) : null;
  }
}

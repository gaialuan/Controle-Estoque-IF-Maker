import { Routes } from '@angular/router';
import { ItensPageComponent } from './pages/itens-page/itens-page.component';
import { MovimentacoesPageComponent } from './pages/movimentacoes-page/movimentacoes-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'itens', pathMatch: 'full' },
  { path: 'itens', component: ItensPageComponent, title: 'Estoque · IF Maker' },
  { path: 'movimentacoes', component: MovimentacoesPageComponent, title: 'Movimentações · IF Maker' },
  { path: '**', redirectTo: 'itens' }
];

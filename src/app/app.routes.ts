import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/auth/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'auth/registro',
    loadComponent: () =>
      import('./pages/auth/registro/registro.page').then(m => m.RegistroPage),
  },
  {
    path: 'cliente/inicio',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cliente/inicio/inicio.page').then(m => m.InicioPage),
  },
  {
    path: 'cliente/catalogo',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cliente/catalogo/catalogo.page').then(m => m.CatalogoPage),
  },
  {
    path: 'cliente/carrito',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cliente/carrito/carrito.page').then(m => m.CarritoPage),
  },
  {
  path: 'cliente/pago-tarjeta',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./pages/cliente/pago/pago-tarjeta.page').then(m => m.PagoTarjetaPage),
},
{
  path: 'cliente/pago-yape',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./pages/cliente/pago/pago-yape.page').then(m => m.PagoYapePage),
},
  {
    path: 'cliente/mis-pedidos',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/cliente/mis-pedidos/mis-pedidos.page').then(m => m.MisPedidosPage),
  },
  {
    path: 'admin/dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/admin/dashboard/dashboard.page').then(m => m.DashboardPage),
  },
  {
    path: 'admin/productos',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/admin/productos/productos.page').then(m => m.ProductosPage),
  },
  {
    path: 'admin/pedidos',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/admin/pedidos/pedidos.page').then(m => m.PedidosPage),
  },
  {
    path: 'repartidor/entregas',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/repartidor/entregas/entregas.page').then(m => m.EntregasPage),
  },
  {
    path: '**',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
];
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'cliente/catalogo',
    pathMatch: 'full',
  },

  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/auth/login/login.page')
      .then(m => m.LoginPage),
  },

  {
    path: 'auth/registro',
    loadComponent: () =>
      import('./pages/auth/registro/registro.page')
      .then(m => m.RegistroPage),
  },

  {
    path: 'cliente/inicio',
    loadComponent: () =>
      import('./pages/cliente/inicio/inicio.page')
      .then(m => m.InicioPage),
  },

  {
    path: 'cliente/catalogo',
    loadComponent: () =>
      import('./pages/cliente/catalogo/catalogo.page')
      .then(m => m.CatalogoPage),
  },

  {
    path: 'cliente/carrito',
    loadComponent: () =>
      import('./pages/cliente/carrito/carrito.page')
      .then(m => m.CarritoPage),
  },

  {
    path: 'cliente/mis-pedidos',
    loadComponent: () =>
      import('./pages/cliente/mis-pedidos/mis-pedidos.page')
      .then(m => m.MisPedidosPage),
  },

  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./pages/admin/dashboard/dashboard.page')
      .then(m => m.DashboardPage),
  },

  {
    path: 'admin/productos',
    loadComponent: () =>
      import('./pages/admin/productos/productos.page')
      .then(m => m.ProductosPage),
  },

  {
    path: 'admin/pedidos',
    loadComponent: () =>
      import('./pages/admin/pedidos/pedidos.page')
      .then(m => m.PedidosPage),
  },

  {
    path: 'repartidor/entregas',
    loadComponent: () =>
      import('./pages/repartidor/entregas/entregas.page')
      .then(m => m.EntregasPage),
  },

  {
    path: '**',
    redirectTo: 'cliente/catalogo',
    pathMatch: 'full',
  }

];
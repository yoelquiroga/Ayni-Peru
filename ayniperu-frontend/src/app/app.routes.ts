import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'actividades',
    loadComponent: () => import('./features/actividades/actividades').then(m => m.ActividadesComponent)
  },
  {
    path: 'actividades/:id',
    loadComponent: () => import('./features/actividades/detalle/detalle').then(m => m.DetalleComponent)
  },
  
  // ============================================
  // CONTACTO
  // ============================================
  {
    path: 'contacto',
    loadComponent: () => import('./features/contacto/contacto').then(m => m.ContactoComponent)
  },
  
  // ============================================
  // PÁGINA DONAR (Beneficiarios Públicos)
  // ============================================
  {
    path: 'donar',
    loadComponent: () => import('./features/donar/donar').then(m => m.DonarComponent),
    canActivate: [authGuard]
  },
  {
    path: 'donar/:id',
    loadComponent: () => import('./features/donar/detalle/detalle-beneficiario').then(m => m.DetalleBeneficiarioComponent),
    canActivate: [authGuard]
  },
  
  // ============================================
  // RUTAS DEL VOLUNTARIO
  // ============================================
  {
    path: 'mi-perfil',
    loadComponent: () => import('./features/voluntario/perfil/perfil').then(m => m.PerfilComponent),
    canActivate: [authGuard]
  },
  {
    path: 'mis-actividades',
    loadComponent: () => import('./features/voluntario/mis-actividades/mis-actividades').then(m => m.MisActividadesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'mis-donaciones',
    loadComponent: () => import('./features/voluntario/mis-donaciones/mis-donaciones').then(m => m.MisDonacionesComponent),
    canActivate: [authGuard]
  },
  
  // ============================================
  // RUTAS DEL ADMIN
  // ============================================
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/layout/layout').then(m => m.AdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.DashboardComponent)
      },
      
      // USUARIOS (sin ruta de editar, el modal lo maneja)
      {
        path: 'usuarios',
        loadComponent: () => import('./features/admin/usuarios/usuarios').then(m => m.UsuariosComponent)
      },
      
      // ACTIVIDADES (solo lista, modal maneja crear/editar)
      {
        path: 'actividades',
        loadComponent: () => import('./features/admin/actividades/actividades').then(m => m.ActividadesComponent)
      },
      
      // BENEFICIARIOS (admin)
      {
        path: 'beneficiarios',
        loadComponent: () => import('./features/admin/beneficiarios/beneficiarios').then(m => m.BeneficiariosComponent)
      },
      
      // DONACIONES
      {
        path: 'donaciones',
        loadComponent: () => import('./features/admin/donaciones/donaciones').then(m => m.DonacionesComponent)
      },
      
      // ALIADOS
      {
        path: 'aliados',
        loadComponent: () => import('./features/admin/aliados/aliados').then(m => m.AliadosComponent)
      },

      // CONFIGURACIÓN
      {
        path: 'configuracion',
        loadComponent: () => import('./features/admin/configuracion/configuracion').then(m => m.ConfiguracionComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
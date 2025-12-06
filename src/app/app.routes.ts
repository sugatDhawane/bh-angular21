import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { AuthGuard } from './core/auth/auth.guard';

export const routes: Routes = [
    {
        path: '', 
        redirectTo: 'login', 
        pathMatch: 'full'
    },
    {
        path: 'login', 
        component: LoginComponent
    },
    {
        path: 'app',
        canActivate: [AuthGuard], 
        loadChildren: () => import('./features/application/application.routes').then(m => m.ApplicationRoutesModule)}
];

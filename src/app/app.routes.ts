import {type Routes} from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: async () => import('./layout/layout').then((m) => m.Layout),
        children: [
            {path: '', pathMatch: 'full', redirectTo: 'lists'},
            {
                path: 'lists',
                title: 'Списки',
                loadComponent: async () => import('./lists/list').then((m) => m.List),
            },
        ],
    },
    {
        path: 'auth',
        loadChildren: async () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
    },
    {path: '**', redirectTo: ''},
];

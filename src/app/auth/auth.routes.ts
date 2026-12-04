import {type Routes} from '@angular/router';

export const AUTH_ROUTES: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'auth/sign-in'},
    {
        path: 'auth',
        loadComponent: async () => import('./auth').then((m) => m.Auth),
        children: [
            {path: '', pathMatch: 'full', redirectTo: 'sign-in'},
            {
                path: 'sign-in',
                title: 'Вход',
                loadComponent: async () =>
                    import('./sign-in/sign-in').then((m) => m.SignIn),
            },
            {
                path: 'sign-up',
                title: 'Регистрация',
                loadComponent: async () =>
                    import('./sign-up/sign-up').then((m) => m.SignUp),
            },
        ],
    },
];

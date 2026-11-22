import {type Routes} from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: async () => import('./layout/layout').then((m) => m.Layout),
        children: [
            {path: '', pathMatch: 'full', redirectTo: 'activity'},
            {
                path: 'nutrition',
                loadComponent: async () =>
                    import('./activity/activity').then((m) => m.Activity),
            },
            {
                path: 'nutrition',
                loadComponent: async () =>
                    import('./nutrition/nutrition').then((m) => m.Nutrition),
            },
        ],
    },
    {
        path: 'auth',
        loadComponent: async () => import('./auth/auth').then((m) => m.Auth),
        children: [
            {path: '', pathMatch: 'full', redirectTo: 'sign-in'},
            {
                path: 'sign-in',
                loadComponent: async () =>
                    import('./auth/sign-in/sign-in').then((m) => m.SignIn),
            },
            {
                path: 'sign-up',
                loadComponent: async () =>
                    import('./auth/sign-up/sign-up').then((m) => m.SignUp),
            },
        ],
    },
];

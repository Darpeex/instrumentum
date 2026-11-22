import {Component, signal} from '@angular/core';
import {form, FormField, FormRoot, required} from '@angular/forms/signals';
import {TuiButton, TuiError, TuiIcon, TuiInput} from '@taiga-ui/core';

interface Credentials {
    login: string;
    password: string;
}
const initialCredentials: Credentials = {login: '', password: ''};

@Component({
    selector: 'app-sign-in',
    imports: [FormField, FormRoot, TuiButton, TuiError, TuiIcon, TuiInput],
    templateUrl: './sign-in.html',
    styleUrl: './sign-in.scss',
})
export class SignIn {
    protected readonly isShown = signal(false);
    protected readonly signInModel = signal<Credentials>(initialCredentials);
    protected signInForm = form(this.signInModel, (path) => {
        required(path.login, {message: 'Поле обязательно для ввода'});
        required(path.password, {message: 'Поле обязательно для ввода'});
    });

    protected signIn(): void {
        console.warn('Войти');
    }
}

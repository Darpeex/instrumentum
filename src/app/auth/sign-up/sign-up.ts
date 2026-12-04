import {Component, signal} from '@angular/core';
import {
    form,
    FormField,
    FormRoot,
    minLength,
    required,
    schema,
} from '@angular/forms/signals';
import {TuiButton, TuiError, TuiIcon, TuiInput} from '@taiga-ui/core';

interface Credentials {
    login: string;
    password: string;
    confirmPassword: string;
}
const initialCredentials: Credentials = {login: '', password: '', confirmPassword: ''};
const credentialsSchema = schema<Credentials>((path) => {
    required(path.login);

    required(path.password);
    minLength(path.password, 8);

    required(path.confirmPassword);
});

@Component({
    selector: 'app-sign-up',
    imports: [FormField, FormRoot, TuiButton, TuiError, TuiIcon, TuiInput],
    templateUrl: './sign-up.html',
    styleUrl: './sign-up.scss',
})
export class SignUp {
    protected readonly isShown = signal(false);
    protected readonly signInModel = signal<Credentials>(initialCredentials);
    protected signInForm = form(this.signInModel, credentialsSchema);

    protected signUp(): void {
        console.warn('Зарегистрироваться');
    }
}

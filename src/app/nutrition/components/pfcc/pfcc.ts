import {Component, input} from '@angular/core';

@Component({
    selector: 'app-pfcc',
    imports: [],
    templateUrl: './pfcc.html',
    styleUrl: './pfcc.scss',
})
export class Pfcc {
    public readonly proteins = input(0);
    public readonly fats = input(0);
    public readonly carbohydrates = input(0);
    public readonly calories = input(0);
}

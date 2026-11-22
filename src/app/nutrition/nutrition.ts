import {Component} from '@angular/core';
import {TuiButton} from '@taiga-ui/core';

import {MealCard} from './components/meal-card/meal-card';

@Component({
    selector: 'app-nutrition',
    imports: [MealCard, TuiButton],
    templateUrl: './nutrition.html',
    styleUrl: './nutrition.scss',
})
export class Nutrition {}

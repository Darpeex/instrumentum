import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
import {TuiInput, TuiTextfield} from '@taiga-ui/core';
import {TuiChevron, TuiDataListWrapper, TuiSelect} from '@taiga-ui/kit';
// import { Pfcc } from '../pfcc/pfcc';
// import { type IFood } from '../../types/food';

@Component({
    selector: 'app-meal-card',
    imports: [
        FormField,
        TuiChevron,
        TuiDataListWrapper,
        TuiInput,
        TuiSelect,
        TuiTextfield,
    ],
    templateUrl: './meal-card.html',
    styleUrl: './meal-card.scss',
})
export class MealCard {
    protected mealForm = form(signal(''));
    protected foods = ['ЦЗ хлеб', 'Сыр'];
}

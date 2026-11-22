import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {TuiTabs} from '@taiga-ui/kit';

import {type IUrl} from '../types';

@Component({
    selector: 'app-order',
    imports: [RouterLink, RouterLinkActive, RouterOutlet, TuiTabs],
    templateUrl: './order.html',
    styleUrl: './order.scss',
})
export class Order {
    protected readonly urls: IUrl[] = [
        {id: 'one-time', label: 'Разовый'},
        {id: 'workout-first', label: 'Тренировка 1'},
        {id: 'workout-second', label: 'Тренировка 2'},
        {id: 'physical', label: 'Физподготовка'},
        {id: 'regular', label: 'Регулярная'},
    ];
}

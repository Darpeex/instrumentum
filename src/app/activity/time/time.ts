import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {TuiTabs} from '@taiga-ui/kit';

import {type IUrl} from '../types';

@Component({
    selector: 'app-time',
    imports: [RouterLink, RouterLinkActive, RouterOutlet, TuiTabs],
    templateUrl: './time.html',
    styleUrl: './time.scss',
})
export class Time {
    protected readonly urls: IUrl[] = [
        {id: 'segments', label: 'Отрезки'},
        {id: 'stopwatch', label: 'Секундомер'},
    ];
}

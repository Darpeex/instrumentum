import {Component} from '@angular/core';

import {Order} from './order/order';
import {Time} from './time/time';

@Component({
    selector: 'app-activity',
    imports: [Order, Time],
    templateUrl: './activity.html',
    styleUrl: './activity.scss',
})
export class Activity {}

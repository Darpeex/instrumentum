import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {TuiButton, TuiHint, TuiIcon} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';

import {appName} from '../shared/constants/labels';

@Component({
    selector: 'app-layout',
    imports: [RouterOutlet, TuiAvatar, TuiButton, TuiHint, TuiIcon],
    templateUrl: './layout.html',
    styleUrl: './layout.scss',
})
export class Layout {
    protected readonly isOpen = signal(false);
    protected appName = appName;
}

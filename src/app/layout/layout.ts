import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {
    TuiButton,
    TuiDataList,
    TuiDropdown,
    TuiHint,
    TuiIcon,
    TuiScrollbar,
} from '@taiga-ui/core';

@Component({
    selector: 'app-layout',
    imports: [
        RouterOutlet,
        TuiButton,
        TuiDataList,
        TuiDropdown,
        TuiHint,
        TuiIcon,
        TuiScrollbar,
    ],
    templateUrl: './layout.html',
    styleUrl: './layout.scss',
})
export class Layout {
    protected readonly sections = ['Списки'];
    protected readonly isOpen = signal(false);

    protected open(): void {
        this.isOpen.set(false);
    }
}

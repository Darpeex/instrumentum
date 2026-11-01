import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TuiButton, TuiIcon, TuiHintDirective, TuiHint } from '@taiga-ui/core';
import { appName } from '../shared/constants/labels';

@Component({
  imports: [RouterOutlet, TuiButton, TuiIcon, TuiHintDirective, TuiHint],
  selector: 'app-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {
  protected isOpen = signal(false);
  protected appName = appName;
}

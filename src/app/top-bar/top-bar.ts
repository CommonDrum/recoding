import { ChangeDetectionStrategy, Component } from '@angular/core';

interface NavLink {
  label: string;
  id: string;
}

@Component({
  selector: 'top-bar',
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly links: NavLink[] = [
    { label: 'About', id: 'about' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Preferences', id: 'preferences' },
  ];

  // mock handlers — no pages wired up yet
  protected open(id: string): void {
    console.log(`[top-bar] navigate → ${id}`);
  }

  protected login(): void {
    console.log('[top-bar] login');
  }
}

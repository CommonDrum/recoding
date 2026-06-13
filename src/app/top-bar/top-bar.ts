import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  label: string;
  id: string;
  /** route to navigate to; omitted links are still mocks for now */
  route?: string;
}

@Component({
  selector: 'top-bar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly links: NavLink[] = [
    { label: 'About', id: 'about' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Preferences', id: 'preferences', route: '/preferences' },
  ];

  // mock handlers — pages not wired up yet
  protected open(id: string): void {
    console.log(`[top-bar] navigate → ${id}`);
  }

  protected login(): void {
    console.log('[top-bar] login');
  }
}

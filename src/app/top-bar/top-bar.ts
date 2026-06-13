import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

interface NavLink {
  label: string;
  id: string;
  /** Material Symbols icon name */
  icon: string;
  /** route to navigate to; omitted links are still mocks for now */
  route?: string;
}

@Component({
  selector: 'top-bar',
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly links: NavLink[] = [
    { label: 'About', id: 'about', icon: 'info' },
    { label: 'Pricing', id: 'pricing', icon: 'sell' },
    { label: 'Preferences', id: 'preferences', icon: 'settings', route: '/preferences' },
  ];

  // mock handlers — pages not wired up yet
  protected open(id: string): void {
    console.log(`[top-bar] navigate → ${id}`);
  }

  protected login(): void {
    console.log('[top-bar] login');
  }
}

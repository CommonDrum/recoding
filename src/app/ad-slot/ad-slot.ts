import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'ad-slot',
  templateUrl: './ad-slot.html',
  styleUrl: './ad-slot.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdSlot {}

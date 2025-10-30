import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolarisUiBase } from '../polaris-ui-base';
import { PolarisBadgeColor, PolarisBadgeSizeSquare } from './_enums';

@Component({
    selector: 'polaris-badge',
    imports: [CommonModule],
    templateUrl: './polaris-badge.component.html',
    styleUrl: './polaris-badge.component.scss'
})
export class PolarisBadge extends PolarisUiBase {
  @Input() color: PolarisBadgeColor = PolarisBadgeColor.Primary;
  @Input() sizeSquare?: PolarisBadgeSizeSquare;

  public get badgeColorClass(): string {
    return `polaris-badge-color-${this.color as string}`;
  }

  public get badgeSizeClass(): string {
    return this.sizeSquare ? `polaris-badge-size-square-${this.sizeSquare}` : '';
  }
}

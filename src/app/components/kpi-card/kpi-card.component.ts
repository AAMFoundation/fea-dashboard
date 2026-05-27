import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Kpi } from '../../models/dashboard.models';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi" [class.kpi--clickable]="clickable">
      <div class="kpi__label">{{ kpi.label }}</div>
      <div class="kpi__value" [class]="'kpi__value--' + kpi.accent">{{ kpi.value }}</div>
      <div class="kpi__caption">{{ kpi.caption }}</div>
      <div class="kpi__bar" [class]="'kpi__bar--' + kpi.accent"></div>
    </div>
  `,
  styles: [`
    .kpi {
      position: relative;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 16px 18px 20px;
      box-shadow: var(--shadow-card);
      min-height: 118px;
      display: flex;
      flex-direction: column;
      transition: transform .15s ease, box-shadow .15s ease;
      overflow: hidden;
    }
    .kpi--clickable { cursor: pointer; }
    .kpi:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
    .kpi__label {
      font-size: 12.5px; font-weight: 700; color: var(--text-muted);
      text-transform: none; letter-spacing: .1px; margin-bottom: 6px;
    }
    .kpi__value { font-size: 30px; font-weight: 800; line-height: 1.05; color: var(--text-strong); }
    .kpi__value--red { color: var(--text-strong); }
    .kpi__caption { font-size: 12px; color: var(--text-faint); margin-top: 8px; font-weight: 500; }
    .kpi__bar {
      position: absolute; left: 18px; right: 18px; bottom: 12px; height: 3px;
      border-radius: 3px; width: 46px;
    }
    .kpi__bar--blue { background: var(--status-blue); }
    .kpi__bar--red { background: var(--status-red); }
    .kpi__bar--green { background: var(--status-green); }
    .kpi__bar--amber { background: var(--status-amber); }
  `],
})
export class KpiCardComponent {
  @Input({ required: true }) kpi!: Kpi;
  @Input() clickable = false;
}

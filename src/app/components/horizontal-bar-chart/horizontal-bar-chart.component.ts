import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AmBar } from '../../models/dashboard.models';

@Component({
  selector: 'app-horizontal-bar-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hbc">
      <div class="hbc__legend">
        <span class="hbc__leg"><i class="dot dot--red"></i>Below 50%</span>
        <span class="hbc__leg"><i class="dot dot--amber"></i>50-59%</span>
        <span class="hbc__leg"><i class="dot dot--green"></i>60%+</span>
      </div>

      <div class="hbc__rows">
        <!-- floor line -->
        <div class="hbc__floor" [style.left]="floorLeft">
          <span class="hbc__floor-label">{{ floor }}% floor</span>
        </div>

        @for (bar of bars; track bar.name) {
          <div class="hbc__row">
            <div class="hbc__namecol">
              <span class="hbc__name">{{ bar.name }}</span>
              <span class="hbc__hier">{{ bar.hierarchy }}</span>
            </div>
            <div class="hbc__track">
              <div class="hbc__bar"
                   [class]="'hbc__bar--' + colorFor(bar.value)"
                   [style.width.%]="scale(bar.value)">
              </div>
              <span class="hbc__val">{{ bar.value }}%</span>
            </div>
          </div>
        }
      </div>

      <div class="hbc__xaxis">
        <span></span>
        <div class="hbc__ticks">
          <span>40%</span><span>60%</span><span>80%</span><span>100%</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hbc { width: 100%; }
    .hbc__legend { display: flex; gap: 22px; justify-content: flex-end; margin-bottom: 16px; }
    .hbc__leg { font-size: 12.5px; font-weight: 600; color: var(--text-muted);
      display: inline-flex; align-items: center; gap: 7px; }
    .dot { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .dot--red { background: var(--bar-red); }
    .dot--amber { background: var(--bar-amber); }
    .dot--green { background: var(--bar-green); }

    .hbc__rows { position: relative; }
    .hbc__floor { position: absolute; top: -4px; bottom: 6px; width: 0;
      border-left: 2px dashed var(--status-amber); z-index: 2; }
    .hbc__floor-label { position: absolute; top: -16px; left: 6px; white-space: nowrap;
      font-size: 11.5px; font-weight: 700; color: var(--status-amber); }

    .hbc__row { display: flex; align-items: center; gap: 12px; height: 30px; }
    .hbc__namecol { flex: 0 0 200px; text-align: right; display: flex;
      flex-direction: column; line-height: 1.15; }
    .hbc__name { font-size: 13px; font-weight: 700; color: var(--text-strong); }
    .hbc__hier { font-size: 10.5px; color: var(--text-faint); }
    .hbc__track { position: relative; flex: 1 1 auto; height: 100%; display: flex; align-items: center; }
    .hbc__bar { height: 17px; border-radius: 3px; min-width: 3px;
      transition: width .5s cubic-bezier(.22,.61,.36,1); }
    .hbc__bar--red { background: var(--bar-red); }
    .hbc__bar--amber { background: var(--bar-amber); }
    .hbc__bar--green { background: var(--bar-green); }
    .hbc__val { font-size: 12.5px; font-weight: 700; color: var(--text-strong); margin-left: 8px; white-space: nowrap; }

    .hbc__xaxis { display: flex; gap: 12px; margin-top: 8px; }
    .hbc__xaxis > span { flex: 0 0 200px; }
    .hbc__ticks { flex: 1 1 auto; display: flex; }
    /* ticks aligned to 40/60/80/100 across the 40-100 scale */
    .hbc__ticks span { font-size: 11px; color: var(--text-faint); }
    .hbc__ticks span:nth-child(1) { flex: 0 0 0; }
    .hbc__ticks span:nth-child(2) { flex: 1 1 0; text-align: center; }
    .hbc__ticks span:nth-child(3) { flex: 1 1 0; text-align: center; }
    .hbc__ticks span:nth-child(4) { flex: 1 1 0; text-align: right; }
  `],
})
export class HorizontalBarChartComponent {
  @Input({ required: true }) bars: AmBar[] = [];
  @Input() floor = 60;

  /** chart scale runs from 40% (left) to 100% (right) */
  private readonly axisMin = 40;
  private readonly axisMax = 100;

  scale(v: number): number {
    const clamped = Math.max(this.axisMin, Math.min(this.axisMax, v));
    return ((clamped - this.axisMin) / (this.axisMax - this.axisMin)) * 100;
  }

  get floorLeft(): string {
    // namecol is 200px + 12px gap = 212px, then floor sits at scaled % of the track
    return `calc(212px + (100% - 212px) * ${this.scale(this.floor) / 100})`;
  }

  colorFor(v: number): 'red' | 'amber' | 'green' {
    if (v < 50) return 'red';
    if (v < 60) return 'amber';
    return 'green';
  }
}

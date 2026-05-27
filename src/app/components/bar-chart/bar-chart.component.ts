import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BarPoint } from '../../models/dashboard.models';

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bc">
      <div class="bc__sub">{{ subtitle }}</div>
      <div class="bc__plot">
        <div class="bc__yaxis">
          @for (g of gridLines; track g) {
            <span class="bc__ytick">{{ g }}%</span>
          }
        </div>
        <div class="bc__grid">
          @for (g of gridLines; track g) {
            <div class="bc__gridline"></div>
          }
          <div class="bc__bars">
            @for (bar of bars; track bar.label) {
              <div class="bc__col">
                <div class="bc__barwrap">
                  @if (bar.value !== null) {
                    <span class="bc__pct">{{ bar.value }}%</span>
                    <div class="bc__bar"
                         [style.height.%]="(bar.value / max) * 100"></div>
                  } @else {
                    <span class="bc__na">n/a</span>
                    <div class="bc__bar bc__bar--na"></div>
                  }
                </div>
                <span class="bc__xlabel">{{ bar.label }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .bc { width: 100%; }
    .bc__sub { font-size: 12.5px; font-weight: 700; color: var(--status-blue); margin-bottom: 18px; }
    .bc__plot { display: flex; gap: 8px; height: 300px; }
    .bc__yaxis {
      display: flex; flex-direction: column; justify-content: space-between;
      padding-bottom: 26px; flex: 0 0 auto; width: 34px;
    }
    .bc__ytick { font-size: 11px; color: var(--text-faint); text-align: right; }
    .bc__grid { position: relative; flex: 1 1 auto; display: flex; flex-direction: column;
      justify-content: space-between; padding-bottom: 26px; }
    .bc__gridline { border-top: 1px dashed #eef1f5; height: 0; }
    .bc__bars {
      position: absolute; inset: 0; bottom: 26px;
      display: flex; align-items: flex-end; gap: 4%;
      padding: 0 1%;
    }
    .bc__col { flex: 1 1 0; display: flex; flex-direction: column;
      align-items: center; height: 100%; justify-content: flex-end; }
    .bc__barwrap { position: relative; width: 70%; max-width: 64px; height: 100%;
      display: flex; align-items: flex-end; justify-content: center; }
    .bc__bar {
      width: 100%; background: var(--bar-red);
      border-radius: 5px 5px 0 0; min-height: 4px;
      transition: height .5s cubic-bezier(.22,.61,.36,1);
    }
    .bc__bar--na { height: 3px !important; background: var(--status-green); border-radius: 2px; }
    .bc__pct { position: absolute; top: -20px; left: 50%; transform: translateX(-50%);
      font-size: 13px; font-weight: 800; color: var(--text-strong); white-space: nowrap; }
    .bc__na { position: absolute; top: -2px; left: 50%; transform: translateX(-50%);
      font-size: 12px; font-weight: 700; color: var(--status-green); }
    .bc__xlabel { position: absolute; bottom: -22px; font-size: 12px; font-weight: 700;
      color: var(--text-muted); }
  `],
})
export class BarChartComponent {
  @Input({ required: true }) bars: BarPoint[] = [];
  @Input() subtitle = '';
  @Input() max = 100;
  gridLines = [100, 75, 50, 25, 0];
}
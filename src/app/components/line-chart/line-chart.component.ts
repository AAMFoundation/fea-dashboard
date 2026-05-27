import { Component, Input, OnChanges, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LinePoint } from '../../models/dashboard.models';

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lc">
      <div class="lc__sub">{{ subtitle }}</div>
      <div class="lc__plot">
        <div class="lc__yaxis">
          <span>{{ yMax }}</span>
          <span>{{ yMid }}</span>
          <span>{{ yMin }}</span>
        </div>
        <div class="lc__svgwrap">
          <svg [attr.viewBox]="'0 0 ' + W + ' ' + H" preserveAspectRatio="none" class="lc__svg">
            <defs>
              <linearGradient id="lcfill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="rgba(20,160,133,0.22)" />
                <stop offset="100%" stop-color="rgba(20,160,133,0.0)" />
              </linearGradient>
            </defs>
            <path [attr.d]="areaPath" fill="url(#lcfill)" />
            <path [attr.d]="linePath" fill="none" stroke="#14a085" stroke-width="2.5"
                  stroke-linejoin="round" stroke-linecap="round" />
            @for (p of pts; track p.x; let i = $index) {
              <circle [attr.cx]="p.x" [attr.cy]="p.y" r="5"
                      [attr.fill]="points[i].delta < 0 ? '#e23b3b' : '#fff'"
                      [attr.stroke]="points[i].delta < 0 ? '#e23b3b' : '#14a085'"
                      stroke-width="2.5" />
            }
          </svg>
          <!-- delta badges + x labels -->
          <div class="lc__overlay">
            @for (p of points; track p.label; let i = $index) {
              <div class="lc__col" [style.left.%]="(i / (points.length - 1)) * 100">
                <span class="lc__delta"
                      [class.lc__delta--neg]="p.delta < 0"
                      [style.top.px]="badgeTop(i)">
                  {{ p.delta > 0 ? '+' : '' }}{{ p.delta }}
                </span>
                <span class="lc__xlabel">{{ p.label }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lc { width: 100%; }
    .lc__sub { font-size: 12.5px; font-weight: 700; color: var(--text-strong); margin-bottom: 14px; }
    .lc__plot { display: flex; gap: 10px; }
    .lc__yaxis { display: flex; flex-direction: column; justify-content: space-between;
      height: 240px; padding-bottom: 56px; width: 38px; }
    .lc__yaxis span { font-size: 11px; color: var(--text-faint); text-align: right; }
    .lc__svgwrap { position: relative; flex: 1 1 auto; height: 240px; }
    .lc__svg { width: 100%; height: 184px; display: block; overflow: visible; }
    .lc__overlay { position: absolute; inset: 0; }
    .lc__col { position: absolute; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; }
    .lc__delta { position: absolute; font-size: 12px; font-weight: 800;
      color: var(--status-green); white-space: nowrap; }
    .lc__delta--neg { color: var(--status-red);
      background: var(--status-red); color: #fff; padding: 2px 6px; border-radius: 5px; }
    .lc__xlabel { position: absolute; top: 196px; font-size: 12px; font-weight: 700;
      color: var(--text-muted); }
  `],
})
export class LineChartComponent implements OnChanges {
  @Input({ required: true }) points: LinePoint[] = [];
  @Input() subtitle = '';

  readonly W = 1000;
  readonly H = 184;

  pts: { x: number; y: number }[] = [];
  linePath = '';
  areaPath = '';
  yMax = 0; yMid = 0; yMin = 0;

  ngOnChanges(): void {
    if (!this.points.length) return;
    const vals = this.points.map((p) => p.value);
    const dataMax = Math.max(...vals);
    const dataMin = Math.min(...vals);
    const pad = Math.max(4, Math.round((dataMax - dataMin) * 0.4));
    this.yMax = dataMax + pad;
    this.yMin = dataMin - pad;
    this.yMid = Math.round((this.yMax + this.yMin) / 2);

    const range = this.yMax - this.yMin || 1;
    const n = this.points.length;
    this.pts = this.points.map((p, i) => ({
      x: (i / (n - 1)) * this.W,
      y: this.H - ((p.value - this.yMin) / range) * this.H,
    }));

    this.linePath = this.pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    this.areaPath =
      this.linePath + ` L ${this.W} ${this.H} L 0 ${this.H} Z`;
  }

  badgeTop(i: number): number {
    // place the delta badge just below each point marker
    const y = this.pts[i]?.y ?? 0;
    const scaled = (y / this.H) * 184;
    return Math.min(168, scaled + 12);
  }
}

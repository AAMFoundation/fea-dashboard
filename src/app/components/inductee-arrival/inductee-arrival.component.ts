import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { KpiCardComponent } from '../kpi-card/kpi-card.component';
import { BarChartComponent } from '../bar-chart/bar-chart.component';
import { WatchListComponent } from '../watch-list/watch-list.component';

@Component({
  selector: 'app-inductee-arrival',
  standalone: true,
  imports: [CommonModule, KpiCardComponent, BarChartComponent, WatchListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-row">
      @for (kpi of svc.inducteeKpis; track kpi.label) {
        <app-kpi-card [kpi]="kpi" />
      }
      <!-- Dropouts / reason-categories card -->
      <div class="reasons card">
        <div class="reasons__label">Dropouts During Induction %</div>
        <div class="reasons__value">n/a</div>
        <div class="reasons__caption">Awaiting dropout-count source field</div>
        <div class="reasons__head">REASON CATEGORIES</div>
        <div class="reasons__grid">
          @for (r of svc.dropoutReasons; track r.id) {
            <span class="reasons__item">{{ r.id }}. {{ r.label }}</span>
          }
        </div>
      </div>
    </div>

    <div class="content-row">
      <section class="card chart-card">
        <h3 class="chart-card__title">Inductee Arrival At Gahru</h3>
        <div class="chart-card__callout">
          <strong>Week 20 no-show</strong>
          <span>64% / 74 people</span>
        </div>
        <app-bar-chart
          [bars]="svc.noShowBars"
          subtitle="Percentage of invited inductees who did not arrive" />
      </section>

      <app-watch-list title="Induction Watch" [rows]="svc.inductionWatch" />
    </div>
  `,
  styles: [`
    .kpi-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr) 1.7fr;
      gap: 14px; margin-bottom: 18px;
    }
    .reasons {
      padding: 16px 18px; background: var(--bg-amber-soft);
      border-color: #f3e6c4; position: relative;
    }
    .reasons__label { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }
    .reasons__value { font-size: 30px; font-weight: 800; color: var(--text-strong); line-height: 1.1; }
    .reasons__caption { font-size: 12px; color: var(--text-faint); margin-bottom: 8px; }
    .reasons__head { font-size: 11px; font-weight: 800; color: var(--status-amber); margin-bottom: 6px; }
    .reasons__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 16px; }
    .reasons__item { font-size: 11px; font-weight: 700; color: #8a6d1f; }

    .content-row {
      display: grid; grid-template-columns: 1.55fr 1fr; gap: 18px;
      align-items: start;
    }
    .chart-card { padding: 22px 24px; position: relative; }
    .chart-card__title { font-size: 18px; font-weight: 800; color: var(--text-strong); margin-bottom: 8px; }
    .chart-card__callout {
      position: absolute; top: 58px; right: 28px;
      background: var(--bg-amber-soft); border: 1px solid #f0e3c0;
      border-radius: 10px; padding: 10px 14px;
      display: flex; flex-direction: column; z-index: 3;
    }
    .chart-card__callout strong { font-size: 13px; color: var(--text-strong); }
    .chart-card__callout span { font-size: 12px; color: var(--text-muted); }

    @media (max-width: 1100px) {
      .kpi-row { grid-template-columns: repeat(2, 1fr); }
      .reasons { grid-column: 1 / -1; }
      .content-row { grid-template-columns: 1fr; }
    }
  `],
})
export class InducteeArrivalComponent {
  svc = inject(DashboardService);
}

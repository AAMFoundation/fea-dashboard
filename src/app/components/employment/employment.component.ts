import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { KpiCardComponent } from '../kpi-card/kpi-card.component';
import { LineChartComponent } from '../line-chart/line-chart.component';

@Component({
  selector: 'app-employment',
  standalone: true,
  imports: [CommonModule, KpiCardComponent, LineChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-row">
      @for (kpi of svc.employmentKpis; track kpi.label) {
        <app-kpi-card [kpi]="kpi" [clickable]="true" />
      }
    </div>

    <div class="content-row">
      <section class="card chart-card">
        <h3 class="chart-card__title">Teacher Net Increase</h3>
        <div class="chart-card__callout">
          <strong>Week 20 / 1761 teachers</strong>
          <span>Net -10 / 6 hired, 16 exited</span>
        </div>
        <app-line-chart [points]="svc.netIncrease" subtitle="Teaching staff" />
      </section>

      <!-- TM Capacity Building (expandable list) -->
      <section class="card tm">
        <div class="tm__head">
          <h3>TM Capacity Building</h3>
          <span class="tm__count">{{ svc.tmCapacity.length }}</span>
        </div>

        @for (row of svc.tmCapacity; track row.rank) {
          <div class="tm__group">
            <button class="tm__row" [class.tm__row--open]="expanded() === row.rank"
                    (click)="toggle(row.rank)">
              <span class="tm__rank">{{ row.rank }}</span>
              <div class="tm__text">
                <span class="tm__title">{{ row.title }}</span>
                <span class="tm__sub">{{ row.subtitle }}</span>
              </div>
              <span class="tm__value">{{ row.value }}</span>
            </button>

            @if (expanded() === row.rank && row.rank === 1) {
              <div class="tm__detail">
                @for (name of svc.tmCapacityDetail; track name; let i = $index) {
                  <div class="tm__detailrow">
                    <span>{{ i + 1 }}. {{ name }}</span>
                    <span class="tm__detailmeta">n/a TMs <em>n/a vacant</em></span>
                  </div>
                }
              </div>
            }
          </div>
        }
      </section>
    </div>
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-bottom: 18px; }
    .content-row { display: grid; grid-template-columns: 1.55fr 1fr; gap: 18px; align-items: start; }
    .chart-card { padding: 22px 24px; position: relative; }
    .chart-card__title { font-size: 18px; font-weight: 800; color: var(--text-strong); margin-bottom: 8px; }
    .chart-card__callout {
      position: absolute; top: 54px; right: 28px;
      background: var(--bg-card-soft); border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 14px;
      display: flex; flex-direction: column; z-index: 3; box-shadow: var(--shadow-card);
    }
    .chart-card__callout strong { font-size: 13px; color: var(--text-strong); }
    .chart-card__callout span { font-size: 12px; color: var(--text-muted); }

    .tm { padding: 18px; }
    .tm__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .tm__head h3 { font-size: 17px; font-weight: 800; color: var(--text-strong); }
    .tm__count { width: 28px; height: 28px; border-radius: 50%; background: var(--header-dark);
      color: #fff; font-size: 13px; font-weight: 700; display: inline-flex;
      align-items: center; justify-content: center; }
    .tm__group { margin-bottom: 8px; }
    .tm__row {
      width: 100%; display: flex; align-items: center; gap: 12px; text-align: left;
      padding: 11px 12px; border-radius: 10px; background: var(--bg-card-soft);
      border: 1px solid var(--border-soft); }
    .tm__row--open { background: var(--bg-blue-soft); border-color: #cfe2f7; }
    .tm__row:hover { background: var(--bg-blue-soft); }
    .tm__rank { width: 26px; height: 26px; border-radius: 50%; background: var(--status-blue);
      color: #fff; font-size: 12px; font-weight: 700; display: inline-flex;
      align-items: center; justify-content: center; flex: 0 0 auto; }
    .tm__text { display: flex; flex-direction: column; flex: 1 1 auto; }
    .tm__title { font-size: 14px; font-weight: 700; color: var(--text-strong); }
    .tm__sub { font-size: 12px; color: var(--text-muted); }
    .tm__value { font-size: 16px; font-weight: 800; color: var(--status-red); }
    .tm__detail { margin: 6px 4px 4px; max-height: 230px; overflow-y: auto;
      border: 1px solid var(--border-soft); border-radius: 10px; }
    .tm__detailrow { display: flex; justify-content: space-between; align-items: center;
      padding: 11px 14px; font-size: 13px; font-weight: 600; color: var(--text-default);
      border-bottom: 1px solid var(--border-soft); }
    .tm__detailrow:last-child { border-bottom: none; }
    .tm__detailmeta { font-size: 12px; color: var(--text-muted); }
    .tm__detailmeta em { color: var(--status-red); font-style: normal; font-weight: 700; margin-left: 4px; }

    @media (max-width: 1100px) {
      .kpi-row { grid-template-columns: repeat(2, 1fr); }
      .content-row { grid-template-columns: 1fr; }
    }
  `],
})
export class EmploymentComponent {
  svc = inject(DashboardService);
  expanded = signal<number | null>(1);

  toggle(rank: number): void {
    this.expanded.update((cur) => (cur === rank ? null : rank));
  }
}

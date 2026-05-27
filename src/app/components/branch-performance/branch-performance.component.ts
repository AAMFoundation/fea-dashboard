import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../services/dashboard.service';
import { KpiCardComponent } from '../kpi-card/kpi-card.component';
import { WatchListComponent } from '../watch-list/watch-list.component';
import { HorizontalBarChartComponent } from '../horizontal-bar-chart/horizontal-bar-chart.component';

@Component({
  selector: 'app-branch-performance',
  standalone: true,
  imports: [
    CommonModule, FormsModule, KpiCardComponent,
    WatchListComponent, HorizontalBarChartComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-row">
      @for (kpi of svc.branchKpis; track kpi.label) {
        <app-kpi-card [kpi]="kpi" />
      }
    </div>

    <div class="main">
      <!-- LEFT RAIL: RM summary cards -->
      <aside class="rail">
        @for (rm of svc.rmSummary; track rm.rank) {
          <div class="rmcard">
            <span class="rmcard__name">{{ rm.title }}</span>
            <span class="rmcard__value">{{ rm.value }}</span>
            <span class="rmcard__sub">{{ rm.subtitle }}</span>
            <div class="rmcard__bar"></div>
          </div>
        }
      </aside>

      <!-- CENTER: ranking chart + tables -->
      <div class="center">
        <section class="card chart-card">
          <div class="chart-card__top">
            <h3>Deepak Verma - 3-Month Average AM Ranking</h3>
            <div class="selectwrap">
              <span>Attendance view</span>
              <select [(ngModel)]="view">
                <option>3-month average</option>
                <option>4-week average</option>
                <option>Latest week</option>
              </select>
            </div>
          </div>
          <app-horizontal-bar-chart [bars]="svc.amRanking" [floor]="60" />
        </section>

        <!-- RM Branch Growth -->
        <section class="card tbl-card">
          <div class="tbl-card__top">
            <h3>RM Branch Growth</h3>
            <div class="selectwrap">
              <span>RM</span>
              <select [(ngModel)]="rmFilter">
                <option>All RMs</option>
                @for (rm of svc.rmGrowth; track rm.rm) { <option>{{ rm.rm }}</option> }
              </select>
            </div>
          </div>

          <div class="grow">
            <div class="grow__header">
              <span>RM</span><span>Active branches</span><span>4W growth %</span>
              <span>Pipeline teachers</span><span>December 2026 milestone</span>
            </div>
            @for (rm of svc.rmGrowth; track rm.rm) {
              <div class="grow__row" [class.grow__row--open]="openRm() === rm.rm"
                   (click)="toggleRm(rm.rm)">
                <span class="grow__rm">{{ rm.rm }}</span>
                <span class="grow__strong">{{ rm.activeBranches }}</span>
                <span class="grow__growth">{{ rm.growth }}</span>
                <span class="grow__strong">{{ rm.pipeline }}</span>
                <span class="grow__milestone">
                  <strong>{{ rm.milestone }}</strong>
                  <em [class.behind]="!rm.onTrack">{{ rm.status }}</em>
                </span>
              </div>
              @if (openRm() === rm.rm && rm.areaManagers.length) {
                <div class="grow__detail">
                  <div class="grow__detailhead">
                    <span>Area Manager Branch Detail</span>
                    <span>Current branches / 4W growth</span>
                  </div>
                  @for (am of rm.areaManagers; track am.name) {
                    <div class="grow__detailrow">
                      <span>{{ am.name }}</span>
                      <span class="grow__detailmeta">{{ am.branches }} <em>{{ am.growth }}</em></span>
                    </div>
                  }
                </div>
              }
            }
          </div>
        </section>

        <!-- Area Manager Performance -->
        <section class="card tbl-card">
          <h3 class="tbl-card__title">Area Manager Performance</h3>
          <table class="amtable">
            <thead>
              <tr><th>Rank</th><th>AM</th><th>State</th><th>RM</th><th>Latest</th><th>4W Avg</th></tr>
            </thead>
            <tbody>
              @for (am of svc.amPerformance; track am.rank) {
                <tr>
                  <td class="amtable__rank">{{ am.rank }}</td>
                  <td>{{ am.am }}</td>
                  <td>{{ am.state }}</td>
                  <td>{{ am.rm }}</td>
                  <td class="amtable__strong">{{ am.latest }}</td>
                  <td>{{ am.avg4w }}</td>
                </tr>
              }
            </tbody>
          </table>
        </section>
      </div>

      <!-- RIGHT RAIL: areas to focus -->
      <div class="rightrail">
        <app-watch-list title="10 Areas To Focus" [rows]="svc.areasToFocus" />
      </div>
    </div>
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-bottom: 18px; }

    .main { display: grid; grid-template-columns: 180px 1fr 290px; gap: 16px; align-items: start; }

    /* left rail */
    .rail { display: flex; flex-direction: column; gap: 12px; }
    .rmcard { background: var(--bg-amber-soft); border: 1px solid #f0e3c0;
      border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; }
    .rmcard__name { font-size: 12.5px; font-weight: 700; color: var(--text-muted); }
    .rmcard__value { font-size: 26px; font-weight: 800; color: var(--text-strong); line-height: 1.1; }
    .rmcard__sub { font-size: 11.5px; color: var(--text-faint); }
    .rmcard__bar { height: 3px; width: 40px; background: var(--status-amber); border-radius: 3px; margin-top: 8px; }

    /* center */
    .center { display: flex; flex-direction: column; gap: 16px; }
    .chart-card { padding: 22px 24px; }
    .chart-card__top, .tbl-card__top { display: flex; align-items: center;
      justify-content: space-between; margin-bottom: 18px; }
    .chart-card__top h3, .tbl-card__top h3, .tbl-card__title {
      font-size: 18px; font-weight: 800; color: var(--text-strong); }
    .selectwrap { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-muted); }
    .selectwrap select { padding: 8px 12px; border: 1px solid var(--border); border-radius: 8px;
      font-family: inherit; font-size: 13px; font-weight: 600; color: var(--text-strong);
      background: var(--bg-card); }

    .tbl-card { padding: 20px 22px; }
    .tbl-card__title { margin-bottom: 14px; }

    /* RM growth grid */
    .grow__header, .grow__row { display: grid;
      grid-template-columns: 1.3fr 1fr 1fr 1fr 1.8fr; align-items: center; }
    .grow__header { padding: 0 14px 10px; font-size: 12px; font-weight: 700;
      color: var(--text-muted); border-bottom: 1px solid var(--border); }
    .grow__row { padding: 16px 14px; cursor: pointer; border-bottom: 1px solid var(--border-soft);
      transition: background .12s ease; }
    .grow__row:hover, .grow__row--open { background: var(--bg-blue-soft); }
    .grow__rm { font-size: 14px; font-weight: 700; color: var(--status-blue); }
    .grow__strong { font-size: 15px; font-weight: 800; color: var(--text-strong); }
    .grow__growth { font-size: 14px; font-weight: 700; color: var(--status-green); }
    .grow__milestone { display: flex; flex-direction: column; }
    .grow__milestone strong { font-size: 15px; font-weight: 800; color: var(--text-strong); }
    .grow__milestone em { font-style: normal; font-size: 12px; font-weight: 700; color: var(--status-green); }
    .grow__milestone em.behind { color: var(--status-red); }
    .grow__detail { background: var(--bg-card-soft); border: 1px solid var(--border-soft);
      border-radius: 10px; margin: 4px 8px 10px; }
    .grow__detailhead { display: flex; justify-content: space-between; padding: 12px 16px;
      font-size: 13px; font-weight: 700; color: var(--text-strong); border-bottom: 1px solid var(--border-soft); }
    .grow__detailrow { display: flex; justify-content: space-between; padding: 13px 16px;
      font-size: 14px; font-weight: 600; border-bottom: 1px solid var(--border-soft); }
    .grow__detailrow:last-child { border-bottom: none; }
    .grow__detailmeta { color: var(--text-muted); font-weight: 700; }
    .grow__detailmeta em { font-style: normal; color: var(--text-faint); margin-left: 8px; font-weight: 600; }

    /* AM table */
    .amtable { width: 100%; border-collapse: collapse; }
    .amtable th { text-align: left; font-size: 12px; font-weight: 700; color: var(--text-muted);
      padding: 0 14px 10px; border-bottom: 1px solid var(--border); }
    .amtable td { padding: 13px 14px; font-size: 14px; color: var(--text-default);
      border-bottom: 1px solid var(--border-soft); }
    .amtable tbody tr:hover { background: var(--bg-blue-soft); }
    .amtable__rank { font-weight: 700; color: var(--text-strong); }
    .amtable__strong { font-weight: 800; color: var(--text-strong); }

    .rightrail { position: sticky; top: 16px; }

    @media (max-width: 1200px) {
      .kpi-row { grid-template-columns: repeat(3, 1fr); }
      .main { grid-template-columns: 1fr; }
      .rail { flex-direction: row; flex-wrap: wrap; }
      .rail .rmcard { flex: 1 1 140px; }
    }
  `],
})
export class BranchPerformanceComponent {
  svc = inject(DashboardService);
  view = '3-month average';
  rmFilter = 'All RMs';
  openRm = signal<string | null>('Manikant Mishra');

  toggleRm(rm: string): void {
    this.openRm.update((cur) => (cur === rm ? null : rm));
  }
}

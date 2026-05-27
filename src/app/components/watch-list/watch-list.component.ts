import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RankRow } from '../../models/dashboard.models';

@Component({
  selector: 'app-watch-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wl card">
      <div class="wl__head">
        <h3>{{ title }}</h3>
        <span class="wl__count">{{ rows.length }}</span>
      </div>
      <div class="wl__body">
        @for (row of rows; track row.rank) {
          <div class="wl__row" [class.wl__row--alt]="row.rank % 2 === 0">
            <span class="wl__rank">{{ row.rank }}</span>
            <div class="wl__text">
              <span class="wl__title">{{ row.title }}</span>
              <span class="wl__sub">{{ row.subtitle }}</span>
            </div>
            <span class="wl__value" [class]="'wl__value--' + (row.emphasis || 'red')">
              {{ row.value }}
            </span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .wl { padding: 18px 18px 12px; height: 100%; }
    .wl__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .wl__head h3 { font-size: 17px; font-weight: 800; color: var(--text-strong); }
    .wl__count {
      display: inline-flex; align-items: center; justify-content: center;
      width: 28px; height: 28px; border-radius: 50%;
      background: var(--header-dark); color: #fff; font-size: 13px; font-weight: 700;
    }
    .wl__body { display: flex; flex-direction: column; gap: 8px; }
    .wl__row {
      display: flex; align-items: center; gap: 12px;
      padding: 11px 12px; border-radius: 10px; background: var(--bg-card-soft);
      border: 1px solid var(--border-soft);
      transition: background .12s ease;
    }
    .wl__row--alt { background: var(--bg-amber-row); }
    .wl__row:hover { background: var(--bg-blue-soft); }
    .wl__rank {
      flex: 0 0 auto; width: 26px; height: 26px; border-radius: 50%;
      background: var(--status-blue); color: #fff;
      font-size: 12px; font-weight: 700;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .wl__text { display: flex; flex-direction: column; flex: 1 1 auto; min-width: 0; }
    .wl__title { font-size: 14px; font-weight: 700; color: var(--text-strong);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wl__sub { font-size: 12px; color: var(--text-muted); margin-top: 1px; }
    .wl__value { font-size: 16px; font-weight: 800; flex: 0 0 auto; }
    .wl__value--red { color: var(--status-red); }
    .wl__value--green { color: var(--status-green); }
    .wl__value--amber { color: var(--status-amber); }
  `],
})
export class WatchListComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) rows: RankRow[] = [];
}

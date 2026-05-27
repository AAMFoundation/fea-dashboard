import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TabDef { id: number; label: string; }

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="tabs card">
      @for (tab of tabs; track tab.id) {
        <button class="tabs__btn"
                [class.tabs__btn--active]="tab.id === active"
                (click)="select.emit(tab.id)">
          <span class="tabs__num">{{ tab.id | number: '2.0-0' }}</span>
          <span class="tabs__label">{{ tab.label }}</span>
        </button>
      }
    </nav>
  `,
  styles: [`
    .tabs {
      display: flex; gap: 6px; padding: 8px; margin-bottom: 22px;
      max-width: 940px; margin-left: auto; margin-right: auto;
    }
    .tabs__btn {
      flex: 1 1 0; display: flex; align-items: center; gap: 10px;
      justify-content: center;
      background: transparent; border: none; border-radius: 12px;
      padding: 13px 18px; color: var(--text-muted);
      font-size: 15px; font-weight: 700; transition: all .15s ease;
    }
    .tabs__btn:hover { background: var(--bg-muted); }
    .tabs__btn--active {
      background: var(--header-dark); color: #fff;
      box-shadow: 0 4px 12px rgba(15,39,71,.28);
    }
    .tabs__num {
      font-size: 12px; font-weight: 800; color: var(--status-blue);
      display: inline-flex; align-items: center; justify-content: center;
    }
    .tabs__btn--active .tabs__num {
      background: #fff; color: var(--header-dark);
      width: 24px; height: 24px; border-radius: 50%;
    }
    @media (max-width: 720px) {
      .tabs { flex-direction: column; }
      .tabs__btn { justify-content: flex-start; }
    }
  `],
})
export class TabsComponent {
  @Input({ required: true }) tabs: TabDef[] = [];
  @Input({ required: true }) active = 1;
  @Output() select = new EventEmitter<number>();
}

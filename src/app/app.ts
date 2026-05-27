import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { TabsComponent, TabDef } from './components/tabs/tabs.component';
import { InducteeArrivalComponent } from './components/inductee-arrival/inductee-arrival.component';
import { EmploymentComponent } from './components/employment/employment.component';
import { BranchPerformanceComponent } from './components/branch-performance/branch-performance.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, HeaderComponent, TabsComponent,
    InducteeArrivalComponent, EmploymentComponent, BranchPerformanceComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="app-shell">
      <app-header />
      <app-tabs [tabs]="tabs" [active]="active()" (select)="active.set($event)" />

      @switch (active()) {
        @case (1) { <app-inductee-arrival /> }
        @case (2) { <app-employment /> }
        @case (3) { <app-branch-performance /> }
      }
    </div>
  `,
})
export class App {
  active = signal(1);
  tabs: TabDef[] = [
    { id: 1, label: 'Inductee Arrival At Gahru' },
    { id: 2, label: 'Employment' },
    { id: 3, label: 'Branch Performance Matrix' },
  ];
}

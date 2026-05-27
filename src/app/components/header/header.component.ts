import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="hdr">
      <h1 class="hdr__title">FEA Performance Dashboard</h1>
    </header>
  `,
  styles: [`
    .hdr {
      background: linear-gradient(100deg, var(--header-dark) 0%, var(--header-mid) 55%, var(--header-light) 100%);
      border-radius: var(--radius-lg);
      padding: 26px 32px;
      box-shadow: 0 8px 24px rgba(15, 39, 71, 0.25);
      margin-bottom: 22px;
    }
    .hdr__title {
      color: #fff; text-align: center; font-size: 38px; font-weight: 800;
      letter-spacing: -0.5px;
    }
    @media (max-width: 720px) {
      .hdr__title { font-size: 26px; }
    }
  `],
})
export class HeaderComponent {}

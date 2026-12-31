import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

// jsdom has no canvas, and the chart's export format check fails without toDataURL
HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the DevExtreme widget', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('.dxc-chart')).toBeTruthy();
  });
});

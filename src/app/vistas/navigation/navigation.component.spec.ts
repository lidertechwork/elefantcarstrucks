import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigarionComponent } from './navigarion.component';

describe('NavigarionComponent', () => {
  let component: NavigarionComponent;
  let fixture: ComponentFixture<NavigarionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [NavigarionComponent],
      imports: [
        MatButtonModule,
        MatIconModule,
        MatListModule,
        MatSidenavModule,
        MatToolbarModule,
      ]
    });
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NavigarionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});

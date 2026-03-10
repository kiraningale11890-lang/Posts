import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MailPage } from './mail-page';

describe('MailPage', () => {
  let component: MailPage;
  let fixture: ComponentFixture<MailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

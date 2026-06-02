import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisDonaciones } from './mis-donaciones';

describe('MisDonaciones', () => {
  let component: MisDonaciones;
  let fixture: ComponentFixture<MisDonaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisDonaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisDonaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

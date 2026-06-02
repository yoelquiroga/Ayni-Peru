import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisActividades } from './mis-actividades';

describe('MisActividades', () => {
  let component: MisActividades;
  let fixture: ComponentFixture<MisActividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisActividades]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisActividades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

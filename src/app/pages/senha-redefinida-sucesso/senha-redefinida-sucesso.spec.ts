import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SenhaRedefinidaSucesso } from './senha-redefinida-sucesso';

describe('SenhaRedefinidaSucesso', () => {
  let component: SenhaRedefinidaSucesso;
  let fixture: ComponentFixture<SenhaRedefinidaSucesso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SenhaRedefinidaSucesso],
    }).compileComponents();

    fixture = TestBed.createComponent(SenhaRedefinidaSucesso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SenhaRedefinidaSucesso } from './senha-redefinida-sucesso';

describe('SenhaRedefinidaSucesso', () => {
  let component: SenhaRedefinidaSucesso;
  let fixture: ComponentFixture<SenhaRedefinidaSucesso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SenhaRedefinidaSucesso],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SenhaRedefinidaSucesso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link back to login', () => {
    const link = (fixture.nativeElement as HTMLElement).querySelector('.submit-button');
    expect(link?.getAttribute('href')).toBe('/login');
  });
});

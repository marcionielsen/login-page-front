import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContaCriadaSucesso } from './conta-criada-sucesso';

describe('ContaCriadaSucesso', () => {
  let component: ContaCriadaSucesso;
  let fixture: ComponentFixture<ContaCriadaSucesso>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContaCriadaSucesso],
    }).compileComponents();

    fixture = TestBed.createComponent(ContaCriadaSucesso);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

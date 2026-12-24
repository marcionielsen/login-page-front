import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContaCriadaErro } from './conta-criada-erro';

describe('ContaCriadaErro', () => {
  let component: ContaCriadaErro;
  let fixture: ComponentFixture<ContaCriadaErro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContaCriadaErro],
    }).compileComponents();

    fixture = TestBed.createComponent(ContaCriadaErro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

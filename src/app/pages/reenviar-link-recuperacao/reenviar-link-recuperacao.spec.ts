import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReenviarLinkRecuperacao } from './reenviar-link-recuperacao';

describe('ReenviarLinkRecuperacao', () => {
  let component: ReenviarLinkRecuperacao;
  let fixture: ComponentFixture<ReenviarLinkRecuperacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReenviarLinkRecuperacao],
    }).compileComponents();

    fixture = TestBed.createComponent(ReenviarLinkRecuperacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

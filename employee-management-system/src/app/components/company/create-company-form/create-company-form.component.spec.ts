import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCompanyFormComponent } from './create-company-form.component';

describe('CreateCompanyFormComponent', () => {
  let component: CreateCompanyFormComponent;
  let fixture: ComponentFixture<CreateCompanyFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCompanyFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCompanyFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

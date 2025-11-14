import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCompanyFormComponent } from './edit-company-form.component';

describe('EditCompanyFormComponent', () => {
  let component: EditCompanyFormComponent;
  let fixture: ComponentFixture<EditCompanyFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCompanyFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCompanyFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

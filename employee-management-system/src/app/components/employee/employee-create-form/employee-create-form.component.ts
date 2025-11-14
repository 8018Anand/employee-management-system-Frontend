import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../services/toast.service';
import { EmployeeService } from '../../../services/employee.service';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-employee-create-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-create-form.component.html',
  styleUrl: './employee-create-form.component.css',
})
export class EmployeeCreateFormComponent {
  private toast = inject(ToastService);
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  employeeForm: FormGroup;
  private endForm: FormGroup | undefined;
  private location = inject(Location);

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      designation: [''],
      comp_id: this.route.snapshot.paramMap.get('compId'),
      date_of_joining: [''],
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    // console.log('Form Submitted:', this.employeeForm.value);
    this.toast.show('Form submitted successfully!', 200);
    this.buildingForm(this.employeeForm);
    // console.log(this.endForm?.value);

    this.employeeService.createEmployee(this.endForm?.value).subscribe({
      next: (response) => {
        // console.log(response);
        this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        this.employeeForm.reset();
        setTimeout(() => {
          this.location.back();
        }, 4000);
      },
      error: (err) => {
        // console.log(err);
        this.toast.show(err.error.statusResponse.message, err.status);
      },
    });
    // this.employeeForm.reset();
  }

  buildingForm(formData: any): any {
    this.endForm = this.fb.group({
      employee: this.fb.group({
        first_name: formData.get('first_name'),
        last_name: formData.get('last_name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        designation: formData.get('designation'),
        comp_id: formData.get('comp_id'),
        date_of_joining: formData.get('date_of_joining'),
      }),
    });
  }
}

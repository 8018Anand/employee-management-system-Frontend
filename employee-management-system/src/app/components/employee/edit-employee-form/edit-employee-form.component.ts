import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ToastService } from '../../../services/toast.service';
import { EmployeeService } from '../../../services/employee.service';

@Component({
  selector: 'app-edit-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-employee-form.component.html',
  styleUrl: './edit-employee-form.component.css',
})
export class EditEmployeeFormComponent {
  private toast = inject(ToastService);
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  employeeForm!: FormGroup;
  private endForm: FormGroup | undefined;
  private location = inject(Location);
  private fb = inject(FormBuilder);
  private emp_id: any;
  private comp_id: any;
  private router = inject(Router);

  ngOnInit() {
    this.emp_id = this.route.snapshot.paramMap.get('empId');
    this.comp_id = this.route.snapshot.paramMap.get('compId');
    this.employeeForm = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      designation: [''],
      comp_id: this.route.snapshot.paramMap.get('compId'),
      date_of_joining: [''],
    });

    this.employeeService.getEmployeeById(this.emp_id).subscribe({
      next: (response) => {
        // this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        // this.emp = response.employee;
        // console.log(response);
        this.employeeForm.patchValue(response.employee);
      },
      error: (err) => {
        this.toast.show(err.error.statusResponse.message, err.status);
        this.router.navigate(['/404NotFound']);
      },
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
    console.log(this.endForm?.value);
    this.employeeService.editEmployeeById(this.emp_id, this.endForm?.value).subscribe({
      next: (response) => {
        // console.log(response);
        this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        setTimeout(() => {
          this.location.back();
        }, 3000);
      },
      error: (err) => {
        // console.log(err);
        this.toast.show(
          err.error.statusResponse.message +
            ' make sure to edit the employee in the existing company',
          err.status
        );
        this.router.navigate(['/404NotFound']);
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
        comp_id: this.comp_id,
        date_of_joining: formData.get('date_of_joining'),
      }),
    });
  }
}

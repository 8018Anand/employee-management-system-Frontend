import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../services/toast.service';
import { CompanyService } from '../../../services/company.service';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-company-form',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-company-form.component.html',
  styleUrl: './edit-company-form.component.css',
})
export class EditCompanyFormComponent {
  private toast = inject(ToastService);
  private companyService = inject(CompanyService);
  companyForm: FormGroup;
  private location = inject(Location);
  private fb = inject(FormBuilder);
  currentYear = new Date().getFullYear();
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private comp_id: any;

  constructor() {
    this.companyForm = this.fb.group({
      company: this.fb.group({
        name: ['', [Validators.required, Validators.minLength(2)]],
        description: ['', [Validators.required, Validators.minLength(5)]],
        found_year: [
          '',
          [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())],
        ],
        headquaters: ['', [Validators.required, Validators.minLength(2)]],
        website_url: [
          '',
          [
            Validators.required,
            Validators.pattern(/^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-]*)*\/?$/),
          ],
        ],
      }),
    });
  }

  ngOnInit() {
    this.comp_id = this.route.snapshot.paramMap.get('compId');

    this.companyService.getCompanyById(this.comp_id).subscribe({
      next: (response) => {
        // this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        this.companyForm.patchValue(response);
      },
      error: (err) => {
        this.toast.show(
          err.error?.errorRespose?.statusResponse?.message || 'Something went wrong',
          err.status
        );
        this.router.navigate(['/404NotFound']);
      },
    });
  }

  onSubmit() {
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }
    this.toast.show('Form submitted successfuly!', 200);
    // console.log(this.companyForm.value);
    this.companyService.editCompany(this.comp_id, this.companyForm.value).subscribe({
      next: (response) => {
        this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        // console.log(response);
        setTimeout(() => {
          this.location.back();
        }, 4000);
      },
      error: (err) => {
        this.toast.show(err?.error?.statusResponse?.message || 'Something went wrong', err.status);
      },
    });
  }
}

import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../services/toast.service';
import { CompanyService } from '../../../services/company.service';
import { Location } from '@angular/common';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-create-company-form',
  imports: [ReactiveFormsModule],
  templateUrl: './create-company-form.component.html',
  styleUrl: './create-company-form.component.css',
})
export class CreateCompanyFormComponent {
  private toast = inject(ToastService);
  private companyService = inject(CompanyService);
  companyForm: FormGroup;
  private location = inject(Location);
  private fb = inject(FormBuilder);
  currentYear = new Date().getFullYear();
  url_prefix = signal('');

  constructor() {
    this.companyForm = this.fb.group({
      company: this.fb.group({
        name: ['', [Validators.required, Validators.minLength(2)]],
        description: [''],
        found_year: [
          '',
          [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())],
        ],
        headquaters: ['', [Validators.required]],
        website_url: [
          '',
          [this.websiteUrlValidator.bind(this)], // Pass selected prefix
        ],
      }),
    });
  }

  onPrefixChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = target?.value || '';
    switch (value) {
      case '1':
        this.url_prefix.set('https://');
        break;
      case '2':
        this.url_prefix.set('http://');
        break;
      default:
        this.url_prefix.set('');
    }
    //this.url_prefix.set(value); // assuming url_prefix is a signal
  }

  onSubmit() {
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }
    this.toast.show('Form submitted successfuly!', 200);
    // console.log(this.companyForm.value);
    this.companyService.createCompany(this.companyForm.value).subscribe({
      next: (response) => {
        this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        this.companyForm.reset();
        setTimeout(() => {
          this.location.back();
        }, 4000);
      },
      error: (err) => {
        // need to do so much work....
        this.toast.show(err.error.statusResponse.message, err.status);
      },
    });
  }

  websiteUrlValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value?.trim() || '';

    if (this.url_prefix().trim() == '') {
      return { domainNotSelected: true };
    }

    // if (value.startsWith('1') || value.startsWith('2')) {
    //   return null;
    // }

    if (value.startsWith('http://') || value.startsWith('https://')) {
      return { duplicatePrefix: true };
    }

    const domainPattern = /^([\w\-]+\.)+[\w\-]+(\/[\w\-]*)*\/?$/;
    if (!domainPattern.test(value)) {
      return { invalidDomain: true };
    }

    return null;
  }
}

// if i not select any thing from the domain -> it shouldnt give any error

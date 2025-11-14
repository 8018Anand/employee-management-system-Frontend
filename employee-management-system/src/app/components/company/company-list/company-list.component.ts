import { Component, inject, signal, computed } from '@angular/core';
import { CompanyService } from '../../../services/company.service';
import { CommonModule } from '@angular/common';
import { Company } from '../../../model/company.model';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../../../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-company-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './company-list.component.html',
  styleUrl: './company-list.component.css',
})
export class CompanyListComponent {
  private companyService = inject(CompanyService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  companies = signal<Company[]>([]);
  isLoading: boolean = false;
  currentPage = 0;
  // pageSize = signal(4);
  pageSize = 5;
  totalPages = 0;
  totalItems = 0;
  globalSortDirection = ''; // default: no sorting
  globalSortBy = 'name'; // fixed field for now
  pageTextSearch = signal('');
  pageLocationSearch = signal('');
  pageSortDirection = signal('');

  ngOnInit(): void {
    const params = {
      page: this.currentPage,
      size: this.pageSize,
      sortBy: this.globalSortBy,
      direction: this.globalSortDirection,
    };
    this.companyService.getParameterizedCompanies(params).subscribe({
      next: (response) => {
        // console.log(response);
        this.companies.set(response.companies);
        this.totalPages = response.totalPages;
        this.totalItems = response.totalItems;
        // this.isLoading = false;
      },
      error: (err) => {
        this.toast.show(err.error?.message || 'Something went wrong!', err.status);
      },
    });
    this.isLoading = false;
  }

  deleteCompany(comp_id: String) {
    this.companyService.deleteCompanyById(comp_id).subscribe({
      next: (response) => {
        // console.log(response);
        this.toast.show(response.statusResponse.message, +response.statusResponse.statusCode);

        this.companies.set(this.companies().filter((c) => c.comp_id !== comp_id));
      },
      error: (err) => {
        const msg =
          err.error?.statusResponse?.message || err.error?.message || 'Something went wrong!';
        const code = err.error?.statusResponse?.statusCode || err.status;
        this.toast.show(msg, code);
      },
    });
  }
  createCompany() {
    this.router.navigate(['/add-company']);
  }

  editCompany(comp_id: any) {
    this.router.navigate([`/edit-company/${comp_id}`]);
  }

  getPaginatedCompanies() {
    this.isLoading = true;

    const params = {
      page: this.currentPage,
      size: this.pageSize,
      sortBy: this.globalSortBy,
      direction: this.globalSortDirection,
      // include other filters like name, location, sortBy, direction if needed
    };

    this.companyService.getParameterizedCompanies(params).subscribe({
      next: (response) => {
        // console.log(response);

        // console.log(response.companies)
        this.companies.set(response.companies);
        this.totalPages = response.totalPages;
        this.totalItems = response.totalItems;
        this.isLoading = false;
      },
      error: (err) => {
        this.toast.show(
          err.error?.statusResponse?.message || 'something went wrong',
          err.statusCode
        );
      },
    });
  }

  changePage(page: number) {
    this.currentPage = page;
    this.getPaginatedCompanies();
  }

  onPageSizeChange(newSize: string) {
    // this.pageSize.set(parseInt(newSize, 10));
    this.pageSize = parseInt(newSize, 10);
    this.currentPage = 0; // reset to first page
    this.getPaginatedCompanies(); // reload with new size
  }
  onSortChange(direction: string) {
    this.globalSortDirection = direction;
    this.currentPage = 0;
    this.getPaginatedCompanies();
  }

  // page related sorting and searching

  filteredCompanies = computed(() => {
    let result = [...this.companies()];

    const nameTerm = this.pageTextSearch().toLowerCase().trim();
    const locationTerm = this.pageLocationSearch().toLowerCase().trim();

    // 🔍 Filter by name
    if (nameTerm) {
      result = result.filter((c) => c.name?.toLowerCase().includes(nameTerm));
    }

    // 🔍 Filter by location
    if (locationTerm) {
      result = result.filter((c) => c.headquaters?.toLowerCase().includes(locationTerm));
    }

    // 🔃 Sort by name
    const direction = this.pageSortDirection();
    if (direction === 'asc') {
      result.sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''));
    } else if (direction === 'desc') {
      result.sort((a, b) => (b.name ?? '').localeCompare(a.name ?? ''));
    }

    return result;
  });
}

import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Company } from '../../../model/company.model';
import { Employee } from '../../../model/employee.model';
import { ToastService } from '../../../services/toast.service';
import { CompanyService } from '../../../services/company.service';
import { EmployeeService } from '../../../services/employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-company-detail',
  standalone: true,
  templateUrl: './company-detail.component.html',
  styleUrl: './company-detail.component.css',
})
export class CompanyDetailComponent {
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);
  private companyService = inject(CompanyService);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  completeCompany!: Company;
  allEmployees = signal<Employee[]>([]);
  // paginatedFilteredEmployeeList = signal<Employee[]>([]);
  comp_id!: any;
  isLoadingCompany = false;
  isLoadingEmployees = false;

  currentPage = signal(0);
  pageSize = signal(5);
  totalPages = signal(0);
  totalItems = signal(0);

  //for searching
  globalSearchTerm = signal('');
  firstNameSearch = signal('');
  emailSearch = signal('');
  phoneSearch = signal('');
  designationSearch = signal('');
  dateSearch = signal('');
  lastNameSearch = signal('');
  showAdvanced = false;

  ngOnInit() {
    this.comp_id = this.route.snapshot.paramMap.get('compId');

    // company
    this.companyService.getCompanyById(this.comp_id).subscribe({
      next: (response) => {
        // this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        this.completeCompany = response.company;
        this.isLoadingCompany = false;
      },
      error: (err) => {
        // console.log(err);
        this.toast.show(err.error.statusResponse.message, err.status);
        this.router.navigate(['/404NotFound']);
      },
    });

    this.getEmployees(this.comp_id);
  }

  getEmployees(comp_id: any) {
    const params = {
      page: this.currentPage(),
      size: this.pageSize(),
    };

    this.employeeService.getPaginatedEmployeesByCompId(comp_id, params).subscribe({
      next: (res) => {
        // console.log(res);
        // console.log(res.employees);
        this.allEmployees.set(res.employees);
        // console.log(this.employees());
        this.totalPages.set(res.totalPages);
        this.totalItems.set(res.totalItems);
      },
      error: (err) => {
        this.toast.show(err.error?.message || 'Failed to load employees', err.status);
      },
    });
  }

  // Button handlers (you can implement navigation later)
  createEmployee(comp_id: any) {
    // this.toast.show('Create Employee clicked!', 200);
    this.router.navigate(['add-employee'], { relativeTo: this.route });
  }

  editEmployee(emp_id: any) {
    // this.toast.show(`Edit ${emp.first_name} clicked!`, 200);
    // console.log(emp_id);
    this.router.navigate([`edit-employee/${emp_id}`], { relativeTo: this.route });
  }

  deleteEmployee(emp_id: String) {
    this.employeeService.DeleteEmployee(emp_id).subscribe({
      next: (response) => {
        // console.log(response);
        this.toast.show(response.statusResponse.message, response.statusResponse.statusCode);
        this.allEmployees.set(this.allEmployees().filter((e) => e.emp_id !== emp_id));
      },
      error: (err) => {
        this.toast.show(err.error.statusResponse.message, err.status);
      },
    });
  }

  changePageSize(pageSize: string, comp_id: any) {
    this.pageSize.set(parseInt(pageSize, 10));
    this.getEmployees(comp_id);
  }

  filteredEmployees = computed(() => {
    const globalTerm = this.globalSearchTerm().toLowerCase().trim();
    const firstNameTerm = this.firstNameSearch().toLowerCase().trim();
    const lastNameTerm = this.lastNameSearch().toLowerCase().trim();
    const emailTerm = this.emailSearch().toLowerCase().trim();
    const phoneTerm = this.phoneSearch().toLowerCase().trim();
    const designationTerm = this.designationSearch().toLowerCase().trim();
    const dateTerm = this.dateSearch().toLowerCase().trim();
    const employees = this.allEmployees();

    return employees.filter((emp) => {
      const matchesGlobal =
        emp.first_name?.toLowerCase().includes(globalTerm) ||
        emp.last_name?.toLowerCase().includes(globalTerm) ||
        emp.email?.toLowerCase().includes(globalTerm) ||
        emp.phone?.toLowerCase().includes(globalTerm) ||
        emp.designation?.toLowerCase().includes(globalTerm) ||
        emp.date_of_joining?.toLowerCase().includes(globalTerm);

      const matchesAdvanced =
        emp.first_name?.toLowerCase().includes(firstNameTerm) &&
        emp.last_name?.toLowerCase().includes(lastNameTerm) &&
        emp.email?.toLowerCase().includes(emailTerm) &&
        emp.phone?.toLowerCase().includes(phoneTerm) &&
        emp.designation?.toLowerCase().includes(designationTerm) &&
        emp.date_of_joining?.toLowerCase().includes(dateTerm);

      return matchesGlobal && matchesAdvanced;
    });
  });

  resetFilters() {
    this.globalSearchTerm.set('');
    this.firstNameSearch.set('');
    this.lastNameSearch.set('');
    this.emailSearch.set('');
    this.phoneSearch.set('');
    this.designationSearch.set('');
    this.dateSearch.set('');
  }
}

import { Routes } from '@angular/router';
import { CompanyListComponent } from './components/company/company-list/company-list.component';
import { CompanyDetailComponent } from './components/company/company-detail/company-detail.component';
import { EmployeeCreateFormComponent } from './components/employee/employee-create-form/employee-create-form.component';
import { EditEmployeeFormComponent } from './components/employee/edit-employee-form/edit-employee-form.component';
import { NotFoundExceptionComponent } from './components/not-found-exception/not-found-exception.component';
import { CreateCompanyFormComponent } from './components/company/create-company-form/create-company-form.component';
import { EditCompanyFormComponent } from './components/company/edit-company-form/edit-company-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'all-companies', pathMatch: 'full' },
  { path: 'all-companies', component: CompanyListComponent },
  { path: 'company/:compId', component: CompanyDetailComponent },
  { path: 'company/:compId/add-employee', component: EmployeeCreateFormComponent },
  { path: 'company/:compId/edit-employee/:empId', component: EditEmployeeFormComponent },
  { path: 'add-company', component: CreateCompanyFormComponent },
  { path: 'edit-company/:compId', component: EditCompanyFormComponent },
  { path: '404NotFound', component: NotFoundExceptionComponent },
  { path: '**', redirectTo: '404NotFound', pathMatch: 'full' },
];

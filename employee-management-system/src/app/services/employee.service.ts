import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/ems/v1/company/employee';

  getAllEmployeesByCompId(comp_id: any): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/all-employees/${comp_id}`);
  }

  createEmployee(formData: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/add-employee`, formData);
  }

  DeleteEmployee(emp_id: any): Observable<any> {
    return this.http.delete<any>(this.baseUrl + '/delete-employee/' + emp_id);
  }

  getEmployeeById(emp_id: any): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/get-employee/' + emp_id);
  }

  editEmployeeById(emp_id: any, formData: any): Observable<any> {
    return this.http.patch<any>(this.baseUrl + '/optEdit-employee/' + emp_id, formData);
  }

  getPaginatedEmployeesByCompId(comp_id: any, params: any): Observable<any> {
    const httpParams = new HttpParams({ fromObject: params });
    return this.http.get<any>(this.baseUrl + '/get-employees', { params: httpParams });
  }
}

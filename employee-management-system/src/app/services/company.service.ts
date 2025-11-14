import { HttpClient, HttpParams, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Company } from '../model/company.model';

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private http = inject(HttpClient);

  // constructor(private http: HttpClient) {}
  private baseUrl: string = 'http://localhost:8080/ems/v1/company';

  private chachedCompanies: Company[] = [];
  getAllCompanies(): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/all-companies');
  }

  getCompanyById(comp_id: any): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/get-company/' + comp_id);
  }

  deleteCompanyById(comp_id: any): Observable<any> {
    return this.http.delete<any>(this.baseUrl + '/delete-company/' + comp_id);
  }

  createCompany(formData: any): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/add-company', formData);
  }

  editCompany(comp_id: any, formData: any): Observable<any> {
    return this.http.patch<any>(this.baseUrl + '/optionalUpdate-company/' + comp_id, formData);
  }

  getParameterizedCompanies(params: any): Observable<any> {
    const httpParams = new HttpParams({ fromObject: params });
    return this.http.get<any>(this.baseUrl + '/get-companies', { params: httpParams });
  }

  SetCatchedCompanies(companies: Company[]): void {
    this.chachedCompanies = companies;
  }

  getCatchedCompanies(): Company[] {
    return this.chachedCompanies;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RequestItem } from '../models/request.interface';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private apiUrl = 'http://localhost:3000/requests';

  constructor(private http: HttpClient) {}

  getAllRequests(): Observable<RequestItem[]> {
    return this.http.get<RequestItem[]>(this.apiUrl);
  }

  getRequestById(id: string): Observable<RequestItem> {
    return this.http.get<RequestItem>(`${this.apiUrl}/${id}`);
  }
}

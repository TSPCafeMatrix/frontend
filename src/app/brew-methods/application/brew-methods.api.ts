import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BrewMethodsApiEndpoint } from '../infrastructure/brew-methods-api-endpoint';
import type { BrewMethod } from '../domain/model/brew-method.entity';

@Injectable({ providedIn: 'root' })
export class BrewMethodsApi {
  constructor(private readonly endpoint: BrewMethodsApiEndpoint) {}

  getAll(): Observable<BrewMethod[]> {
    return this.endpoint.getAll();
  }

  getById(id: number): Observable<BrewMethod> {
    return this.endpoint.getById(id);
  }

  create(method: BrewMethod): Observable<BrewMethod> {
    return this.endpoint.create(method);
  }

  update(id: number, method: BrewMethod): Observable<BrewMethod> {
    return this.endpoint.update(method, id);
  }

  delete(id: number): Observable<void> {
    return this.endpoint.delete(id);
  }
}

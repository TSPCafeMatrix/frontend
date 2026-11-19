import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BeveragesApiEndpoint } from '../infrastructure/beverages-api-endpoint';
import type { Beverage } from '../domain/model/beverage.entity';

@Injectable({ providedIn: 'root' })
export class BeveragesApi {
  constructor(private readonly endpoint: BeveragesApiEndpoint) {}

  getAll(): Observable<Beverage[]> {
    return this.endpoint.getAll();
  }

  getById(id: number): Observable<Beverage> {
    return this.endpoint.getById(id);
  }

  create(beverage: Beverage): Observable<Beverage> {
    return this.endpoint.create(beverage);
  }

  update(id: number, beverage: Beverage): Observable<Beverage> {
    return this.endpoint.update(beverage, id);
  }

  delete(id: number): Observable<void> {
    return this.endpoint.delete(id);
  }
}

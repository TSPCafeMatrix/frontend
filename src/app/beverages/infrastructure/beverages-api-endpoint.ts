import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { catchError, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import type { Beverage } from '../domain/model/beverage.entity';
import { BeverageAssembler } from './beverage.assembler';
import type { BeverageListResponse, BeverageResource } from './beverage.response';

@Injectable({ providedIn: 'root' })
export class BeveragesApiEndpoint extends BaseApiEndpoint<
  Beverage,
  BeverageResource,
  BeverageListResponse,
  BeverageAssembler
> {
  constructor(http: HttpClient, private readonly translate: TranslateService) {
    super(http, `${environment.serverBaseUrl}${environment.beveragesEndpointPath}`, new BeverageAssembler());
  }

  override getAll(): Observable<Beverage[]> {
    return this.http.get<BeverageResource[]>(this.endpointUrl, this.httpOptions).pipe(
      map((list) => (Array.isArray(list) ? list : []).map((r) => this.assembler.toEntityFromResource(r))),
      catchError(this.handleError(this.translate.instant('BEVERAGES.ERRORS.LOAD'))),
    );
  }

  override getById(id: number): Observable<Beverage> {
    return this.http.get<BeverageResource>(`${this.endpointUrl}/${id}`, this.httpOptions).pipe(
      map((r) => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError(this.translate.instant('BEVERAGES.ERRORS.LOAD'))),
    );
  }

  override create(entity: Beverage): Observable<Beverage> {
    return this.http.post<BeverageResource>(this.endpointUrl, this.assembler.toSaveBody(entity), this.httpOptions).pipe(
      map((r) => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError(this.translate.instant('BEVERAGES.ERRORS.SAVE'))),
    );
  }

  override update(entity: Beverage, id: number): Observable<Beverage> {
    return this.http
      .put<BeverageResource>(`${this.endpointUrl}/${id}`, this.assembler.toSaveBody(entity), this.httpOptions)
      .pipe(
        map((r) => this.assembler.toEntityFromResource(r)),
        catchError(this.handleError(this.translate.instant('BEVERAGES.ERRORS.SAVE'))),
      );
  }
}

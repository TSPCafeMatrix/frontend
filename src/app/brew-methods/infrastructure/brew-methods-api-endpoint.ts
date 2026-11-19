import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { catchError, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import type { BrewMethod } from '../domain/model/brew-method.entity';
import { BrewMethodAssembler } from './brew-method.assembler';
import type { BrewMethodListResponse, BrewMethodResource } from './brew-method.response';

@Injectable({ providedIn: 'root' })
export class BrewMethodsApiEndpoint extends BaseApiEndpoint<
  BrewMethod,
  BrewMethodResource,
  BrewMethodListResponse,
  BrewMethodAssembler
> {
  constructor(http: HttpClient, private readonly translate: TranslateService) {
    super(http, `${environment.serverBaseUrl}${environment.brewMethodsEndpointPath}`, new BrewMethodAssembler());
  }

  override getAll(): Observable<BrewMethod[]> {
    return this.http.get<BrewMethodResource[]>(this.endpointUrl, this.httpOptions).pipe(
      map((list) => (Array.isArray(list) ? list : []).map((r) => this.assembler.toEntityFromResource(r))),
      catchError(this.handleError(this.translate.instant('BREW_METHODS.ERRORS.LOAD'))),
    );
  }

  override getById(id: number): Observable<BrewMethod> {
    return this.http.get<BrewMethodResource>(`${this.endpointUrl}/${id}`, this.httpOptions).pipe(
      map((r) => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError(this.translate.instant('BREW_METHODS.ERRORS.LOAD'))),
    );
  }

  override create(entity: BrewMethod): Observable<BrewMethod> {
    return this.http.post<BrewMethodResource>(this.endpointUrl, this.assembler.toSaveBody(entity), this.httpOptions).pipe(
      map((r) => this.assembler.toEntityFromResource(r)),
      catchError(this.handleError(this.translate.instant('BREW_METHODS.ERRORS.SAVE'))),
    );
  }

  override update(entity: BrewMethod, id: number): Observable<BrewMethod> {
    return this.http
      .put<BrewMethodResource>(`${this.endpointUrl}/${id}`, this.assembler.toSaveBody(entity), this.httpOptions)
      .pipe(
        map((r) => this.assembler.toEntityFromResource(r)),
        catchError(this.handleError(this.translate.instant('BREW_METHODS.ERRORS.SAVE'))),
      );
  }
}

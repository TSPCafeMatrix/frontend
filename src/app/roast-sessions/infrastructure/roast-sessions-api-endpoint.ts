import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { catchError, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import type { BaseResponse } from '../../shared/infrastructure/base-resource';
import type { Efficiency, RegisterRoastSession, RoastSession } from '../domain/model/roast-session.entity';
import { RoastSessionAssembler } from './roast-session.assembler';

@Injectable({ providedIn: 'root' })
export class RoastSessionsApiEndpoint extends BaseApiEndpoint<
  RoastSession,
  RoastSession,
  BaseResponse,
  RoastSessionAssembler
> {
  constructor(http: HttpClient, private readonly translate: TranslateService) {
    super(http, `${environment.serverBaseUrl}${environment.roastSessionsEndpointPath}`, new RoastSessionAssembler());
  }

  register(body: RegisterRoastSession): Observable<RoastSession> {
    return this.http
      .post<RoastSession>(this.endpointUrl, body, this.httpOptions)
      .pipe(catchError(this.handleError(this.translate.instant('ROAST_SESSIONS.ERRORS.SAVE'))));
  }

  annull(id: number, reason: string): Observable<RoastSession> {
    return this.http
      .post<RoastSession>(`${this.endpointUrl}/${id}/annulment`, { reason }, this.httpOptions)
      .pipe(catchError(this.handleError(this.translate.instant('ROAST_SESSIONS.ERRORS.ANNUL'))));
  }

  efficiency(from: string, to: string): Observable<Efficiency> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    return this.http
      .get<Efficiency>(`${this.endpointUrl}/efficiency`, { ...this.httpOptions, params })
      .pipe(catchError(this.handleError(this.translate.instant('EFFICIENCY.ERRORS.LOAD'))));
  }
}

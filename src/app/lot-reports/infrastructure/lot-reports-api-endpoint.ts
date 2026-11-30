import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { LotReport } from '../domain/model/lot-report.entity';

@Injectable({ providedIn: 'root' })
export class LotReportsApiEndpoint {
  private readonly url = `${environment.serverBaseUrl}${environment.lotReportsEndpointPath}`;

  constructor(
    private readonly http: HttpClient,
    private readonly translate: TranslateService,
  ) {}

  getByLotId(lotId: number): Observable<LotReport> {
    return this.http
      .get<LotReport>(`${this.url}/${lotId}`)
      .pipe(catchError(() => throwError(() => new Error(this.translate.instant('LOT_REPORTS.ERRORS.LOAD')))));
  }
}

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import type { LotReport } from '../domain/model/lot-report.entity';
import { LotReportsApiEndpoint } from '../infrastructure/lot-reports-api-endpoint';

@Injectable({ providedIn: 'root' })
export class LotReportsApi {
  constructor(private readonly endpoint: LotReportsApiEndpoint) {}

  getByLotId(lotId: number): Observable<LotReport> {
    return this.endpoint.getByLotId(lotId);
  }
}

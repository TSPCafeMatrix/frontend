import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import type { Efficiency, RegisterRoastSession, RoastSession } from '../domain/model/roast-session.entity';
import { RoastSessionsApiEndpoint } from '../infrastructure/roast-sessions-api-endpoint';

@Injectable({ providedIn: 'root' })
export class RoastSessionsApi {
  constructor(private readonly endpoint: RoastSessionsApiEndpoint) {}

  getAll(): Observable<RoastSession[]> {
    return this.endpoint.getAll();
  }

  register(body: RegisterRoastSession): Observable<RoastSession> {
    return this.endpoint.register(body);
  }

  annull(id: number, reason: string): Observable<RoastSession> {
    return this.endpoint.annull(id, reason);
  }

  efficiency(from: string, to: string): Observable<Efficiency> {
    return this.endpoint.efficiency(from, to);
  }
}

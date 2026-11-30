import type { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import type { BaseResponse } from '../../shared/infrastructure/base-resource';
import type { RoastSession } from '../domain/model/roast-session.entity';

/** El recurso REST y la entidad comparten forma. */
export class RoastSessionAssembler implements BaseAssembler<RoastSession, RoastSession, BaseResponse> {
  toEntityFromResource(resource: RoastSession): RoastSession {
    return { ...resource };
  }

  toResourceFromEntity(entity: RoastSession): RoastSession {
    return { ...entity };
  }

  toEntitiesFromResponse(_response: BaseResponse): RoastSession[] {
    return [];
  }
}

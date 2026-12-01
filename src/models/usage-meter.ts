import { Attribute } from '../decorators/attribute';
import { JsonApiModelConfig } from '../decorators/json-api-model';
import { Relation } from '../decorators/relation';
import { Company } from './company';
import { JsonApiModel } from './jsonapi-model';

@JsonApiModelConfig({
    endpoint: 'usageMeters',
})
export class UsageMeter extends JsonApiModel<UsageMeter> {
    @Attribute()
    companyId?: string;

    @Attribute()
    time?: Date;

    @Attribute()
    type?: 'apiRequests';

    @Attribute()
    value?: number;

    @Relation('BelongsTo', () => Company)
    company?: Company;
}

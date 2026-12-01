import { Attribute } from '../decorators/attribute';
import { JsonApiModelConfig } from '../decorators/json-api-model';
import { Relation } from '../decorators/relation';
import { ActionType } from './action-type';
import { AssociationType } from './association-type';
import { AttributeType } from './attribute-type';
import { EntityType } from './entity-type';
import { EventType } from './event-type';
import { JsonApiModel } from './jsonapi-model';
import { Role } from './role';

@JsonApiModelConfig({ endpoint: 'entityTypeMappings' })
export class EntityTypeMapping extends JsonApiModel<EntityTypeMapping> {
    @Attribute()
    actionTypeId?: string;

    @Attribute()
    associationTypeId?: string;

    @Attribute()
    attributeTypeId?: string;

    @Attribute()
    companyId?: string;

    @Attribute()
    entityId?: string;

    @Attribute()
    entityTypeId: string;

    @Attribute()
    eventTypeId?: string;

    @Attribute()
    isInherited?: boolean;

    @Attribute()
    meta?: {
        /**
         * For attribute type mappings, override the `attributeType.schema.description` value (the field's help text) for this entity type
         */
        description?: string;
        /**
         * Use this attribute when previewing an entity.
         */
        displayInPreview?: boolean;
        excludedCompanies?: string[];
        /**
         * For association type mappings, override the `associationType.meta.hasPeriod` value
         */
        hasPeriod?: boolean;
        isHidden?: boolean;
        isImportant?: boolean;
        /**
         * Allow unauthenticated visibility of this resource.
         */
        isPublic?: boolean;
        isReadOnly?: boolean;
        isRequired?: boolean;
        /**
         * System mappings are generated automatically for association types and cannot be edited.
         */
        isSystem?: boolean;
        /**
         * Numeric value used to sort attribute types for display purposes.
         */
        order?: number;
        /**
         * For association type mappings, override the `associationType.meta.sourceSectionLabel` value
         */
        sourceSectionLabel?: string;
        /**
         * For association type mappings, override the `associationType.meta.targetSectionLabel` value
         */
        targetSectionLabel?: string;
    };

    @Attribute()
    privateForAccountId?: string;

    @Attribute()
    roleId?: string;

    @Attribute()
    type: 'associationType' | 'attributeType' | 'eventType' | 'actionType';

    @Relation('BelongsTo', () => EntityType)
    entityType?: EntityType;

    @Relation('BelongsTo', () => AssociationType)
    associationType?: AssociationType;

    @Relation('BelongsTo', () => AttributeType)
    attributeType?: AttributeType;

    @Relation('BelongsTo', () => EventType)
    eventType?: EventType;

    @Relation('BelongsTo', () => ActionType)
    actionType?: ActionType;

    @Relation('BelongsTo', () => Role)
    role?: Role;
}

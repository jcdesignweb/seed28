export abstract class EntityBase<ID = string> {
  constructor(public readonly id: ID) {}

  equals(entity?: EntityBase<ID>): boolean {
    if (entity === null || entity === undefined) return false;
    if (this === entity) return true;
    return this.id === entity.id;
  }
}

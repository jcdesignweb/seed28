import { ValueObjectBase } from '../../../../libs/ddd/value-object.base';

export class UserId extends ValueObjectBase<string> {
  constructor(public readonly id: string) {
    super(id);
    if (!id || id.trim() === '') {
      throw new Error('UserId cannot be empty');
    }
  }

  static create(value: string) {
    if (!value) throw new Error('UserId is required');
    return new UserId(value);
  }

  public getValue() {
    return this.id;
  }
}

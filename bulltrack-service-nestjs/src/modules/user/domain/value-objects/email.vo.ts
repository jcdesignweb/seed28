import { ValueObjectBase } from '../../../../libs/ddd/value-object.base';

export class Email extends ValueObjectBase<string> {
  constructor(public readonly value: string) {
    super(value);

    if (!value.includes('@')) {
      throw new Error('Invalid email');
    }
  }

  getValue() {
    return this.value;
  }
}

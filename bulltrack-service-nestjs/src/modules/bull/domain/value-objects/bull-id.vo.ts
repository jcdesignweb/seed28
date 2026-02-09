export class BullId {
  private constructor(private readonly id: number) {}

  static create(value: number) {
    if (!value) throw new Error('BullId is required');
    return new BullId(value);
  }

  public getValue() {
    return this.id;
  }
}

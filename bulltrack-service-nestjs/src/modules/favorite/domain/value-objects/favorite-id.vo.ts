export class FavoriteId {
  private constructor(private readonly value: string) {}

  static create(value: string) {
    if (!value) throw new Error('FavoriteId is required');
    return new FavoriteId(value);
  }

  toString() {
    return this.value;
  }
}

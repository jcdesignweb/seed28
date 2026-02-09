export abstract class ValueObjectBase<T> {
  constructor(protected readonly props: T) {}

  equals(vo?: ValueObjectBase<T>): boolean {
    if (!vo) return false;
    return JSON.stringify(this.props) === JSON.stringify(vo.props);
  }

  toJSON(): T {
    return this.props;
  }
}

class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) {
      return "Stack Empty";
    }

    return this.items[this.items.length - 1];
  }

  length() {
    return this.items.length;
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

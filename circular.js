
class node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class circularlinkedlist {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  // 

  append(data) {
    const newNode = new node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
  }

  display() {
    let current = this.head;
    let result = "";
    do {
      result += current.data + " -> ";
      current = current.next;
    } while (current !== this.head);
    console.log(result + "(back to " + this.head.data + ")");
  }
}

const circular = new circularlinkedlist();
circular.append(10);
circular.append(20);
circular.append(30);
circular.display();
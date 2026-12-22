
class node {
 constructor(data) {
  this.data = data;
  this.next = null;
  this.previous = null;
 }
}

class doublelinkedlist {
 constructor() {
  this.head = null;
  this.tail = null;
  this.size = 0;
 }
 append(data) {
  const newNode = new node(data);
  if (this.head === null) {
   this.head = newNode;
   this.tail = newNode;
  }
  else {
   newNode.previous = this.tail;
   this.tail.next = newNode;
   this.tail = newNode;
  }
  this.size++;
 }

 prepend(data) {
  const newNode = new node(data);

  if (!this.head) {
   this.head = newNode;
   this.tail = newNode;
  } else {
   newNode.next = this.head;
   this.head.previous = newNode;
   this.head = newNode;
  }
  this.size++;
 }

 delete(data) {
  if (!this.head) return;

  let current = this.head;

  while (current !== null) {
   if (current.data === data) {

    if (current === this.head && current === this.tail) {
     this.head = null;
     this.tail = null;
    }

    else if (current === this.head) {
     this.head = this.head.next;
     this.head.previous = null;
    }

    else if (current === this.tail) {
     this.tail = this.tail.previous;
     this.tail.next = null;
    }

    else {
     current.previous.next = current.next;
     current.next.previous = current.previous;
    }
    this.size--;
    return;
   }
   current = current.next;
  }
 }

 printForward() {
  let current = this.head;
  let result = "null <-> ";
  while (current !== null) {
   result += `${current.data} <-> `;
   current = current.next;
  }
  console.log(result + "null")
 }

 printBackward() {
  let current = this.tail;
  let result = "null <-> ";
  while (current !== null) {
   result += `${current.data} <-> `;
   current = current.previous;
  }
  console.log(result + "null");
 }
}

const dll = new doublelinkedlist();
dll.append(10);
dll.append(20);
dll.append(30);
dll.prepend(5);

dll.printForward();
dll.printBackward();
dll.delete(20);

dll.printForward();

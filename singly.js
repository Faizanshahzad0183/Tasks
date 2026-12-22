
class node {
 constructor(data) {
  this.data = data;
  this.next = null;
 }
}

class singlylinkedlist {
 constructor() {
  this.head = null;
 }

 insertatbeginning(data) {
  const newNode = new node(data);
  newNode.next = this.head;
  this.head = newNode;
 }

 insertatend(data) {
  const newNode = new node(data);
  if (!this.head) {
   this.head = newNode;
   return;
  }
  let current = this.head;
  while (current.next) {
   current = current.next;
  }
  current.next = newNode;
 }

 delete(data) {
  if (this.head.data === data) {
   this.head = this.head.next;
   return;
  }
  let current = this.head;
  while (current.next && current.next.data !== data) {
   current = current.next;
  }

  if (current.next) {
   current.next = current.next.next;
  }
 }

 printList() {
  let current = this.head;
  let result = "";
  while (current) {
   result += `${current.data} -> `;
   current = current.next;
  }
  console.log(result + "null");
 }
}

const list = new singlylinkedlist();
list.insertatend(10);
list.insertatend(20);
list.insertatbeginning(5);
list.insertatbeginning(1);
list.printList();
list.delete(10);
list.printList(); 


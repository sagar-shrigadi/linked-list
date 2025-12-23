class Node {
    constructor(value){
        this.value = value;
        this.nextNode = null;
    }
}

class LinkedList {
    constructor(){
        this.size = 0;
        this.head = null;
    }

    append(value){

        let newNode = new Node(value);

        if(this.size === 0){
            this.head = newNode;
            this.size++;
        } else {
            let currentNode = this.head;

            while(currentNode.nextNode) {
                currentNode = currentNode.nextNode;
            }

            currentNode.nextNode = newNode;
            this.size++;
        }
    }

    prepend(value){
        let newNode = new Node(value);

        if (this.size === 0){
            this.head = newNode;
            this.size++;
        } else {
            let currentNode = this.head;

            this.head = newNode;

            this.head.nextNode = currentNode;

            this.size++;
        }
    }

    tail(){
        if(this.size === 0){
            return undefined;
        } else {
            let currentNode = this.head;

            while (currentNode.nextNode){
                currentNode = currentNode.nextNode;
            }
             
            return currentNode;
        }
    }

    atIndex(index){
        let currentIndex = 0;
        let currentNode = this.head;
        let totalSize = this.size;

        if(index >= totalSize){
            return undefined;
        }else{
            while (currentIndex < index){
                currentNode = currentNode.nextNode;
                currentIndex++;
            }
            return currentNode;
        }
    }

    pop(){ 
        // should remove head node from the list and return its value
        // if used on empty list should return undefined

        if (this.size === 0){
            return undefined;
        }else {
            let currentNode = this.head;
            let nextNode = currentNode.nextNode;

            this.head = nextNode;
            this.size--;

            return currentNode.value;
        }
    }

    contains(value){
        let currentIndex = 0;
        let currentNode = this.head;
        let totalSize = this.size;

        while (currentIndex < totalSize){
            if (currentNode.value === value){
                return {
                    status: true,
                    currentIndex: currentIndex,
                };
            } else {
                currentNode = currentNode.nextNode;
                currentIndex++;
            }
        }
        return {
            status: false,
            currentIndex: currentIndex,
        };
    }

    findIndex(value){
        // returns the index of the node containing the value 
        // if no value return -1
        // if multiple value return first index
        
        let ifValueIsPresent = this.contains(value);

        if (ifValueIsPresent.status){
            return ifValueIsPresent.currentIndex;
        } else {
            return -1;
        }
    }

    toString(){
        // returns the linked list objects as string 
        // if no items in the list, return empty list

        let currentNode = this.head;
        let currentIndex = 0;
        let totalSize = this.size;
        let stringOfLinkedList = '';

        if (totalSize === 0){
            return '';
        }
        while (currentIndex < totalSize){
            if (currentIndex === totalSize - 1){
                stringOfLinkedList += `( ${currentNode.value} ) -> null`;
            }else{
                stringOfLinkedList += `( ${currentNode.value} ) -> `;
            }
            currentNode = currentNode.nextNode;
            currentIndex++;
        }

        return stringOfLinkedList;
    }

    insertAt(index, value){

        let newNode = new Node (value);
        let currentNodeAtIndex = this.atIndex(index);
        let previousNode = this.atIndex(index -1);

        previousNode.nextNode = newNode;
        newNode.nextNode = currentNodeAtIndex;
        
        this.size++;
    }

    removeAt(index){ 
        
        let previousNode = this.atIndex(index - 1);
        let currentNodeAtIndex = this.atIndex(index);
        
        previousNode.nextNode = currentNodeAtIndex.nextNode;
        
        this.size--;
    }
}

const list = new LinkedList();
list.append(111); // 1 
list.append(112); // 2
list.append(113); // 3 
list.append(114); // 4
list.prepend(110); // 0
list.insertAt(3, 115);
console.log(list.toString());
list.removeAt(3);
console.log(list.toString());
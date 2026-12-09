// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        if (!head) {
            return null;
        }

        let temp = head;

        while(temp) {
            let node = new Node(temp.val);
            node.next = temp.next;
            temp.next = node;

            temp = temp.next.next;
        }

        temp = head;

        while(temp) {
            if(temp.random?.next) {
                temp.next.random = temp.random.next;
            }

            temp = temp.next.next;
        }

        temp = head;
        let dummy = new Node(-1, null, null);
        let res = dummy;
        while (temp) {
            res.next = temp.next;
            temp.next = res.next.next;
            
            temp = temp.next;
            res = res.next;
        }

        return dummy.next;

        /*
        let map = new Map();
        let temp = head;
        let arr = [];
        let newHead = new Node(0, null, null);
        let node = newHead;
        let i = 0;
        while(temp) {
            map.set(temp, i);
            node.next = new Node(temp.val, null, null);
            arr.push(node.next);
            temp = temp.next;
            node = node.next;
            i++;
        }

        temp = head;
        node = newHead.next;
        while(temp) {
            let idx = map.get(temp.random);
            node.random = idx != undefined ? arr[idx] : null;
            node = node.next;
            temp = temp.next;
        }

        return newHead.next;
        */
    }
}

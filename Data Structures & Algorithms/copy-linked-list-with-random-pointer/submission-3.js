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

        let l1 = head;
        while (l1) {
            const l2 = new Node(l1.val);
            l2.next = l1.next;
            l1.next = l2;
            l1 = l2.next;
        }

        const newHead = head.next;

        l1 = head;
        while (l1) {
            if (l1.random) {
                l1.next.random = l1.random.next;
            }
            l1 = l1.next.next;
        }

        l1 = head;
        while (l1) {
            const l2 = l1.next;
            l1.next = l2.next;
            if (l2.next) {
                l2.next = l2.next.next;
            }
            l1 = l1.next;
        }

        return newHead;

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

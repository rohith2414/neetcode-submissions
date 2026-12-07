/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let count = this.remove(null, head, n);
        if(count == n) return head.next;
        return head;
    }

    remove(prev, node, n) {
        if(!node.next) return 1;
        let count = this.remove(node, node.next, n);

        if(count == n) {
            node.next = node.next?.next || null;
        }

        return count + 1;
    }
}

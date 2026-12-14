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
     * @param {number} k
     * @return {ListNode}
     */
    reverseKGroup(head, k) {
        let arr = [];
        let temp = head;
        while(temp) {
            arr.push(temp.val);
            temp = temp.next;
        }

        if(arr.length < k) return head;

        let iteration = 1;
        let dummy = new ListNode(0, null);
        temp = dummy;
        while(iteration <= Math.floor(arr.length / k)) {
            for(let i = iteration * k - 1; i >= (iteration - 1) * k; i--) {
                temp.next = new ListNode(arr[i]);
                temp = temp.next;
            }
            iteration++;
        }
        if((arr.length / k) % 1 != 0) {
            let start = Math.floor(arr.length / k) * k;
            for(let i = start; i < arr.length; i++) {
                temp.next = new ListNode(arr[i]);
                temp = temp.next;
            }
        }
        return dummy.next;
    }
}

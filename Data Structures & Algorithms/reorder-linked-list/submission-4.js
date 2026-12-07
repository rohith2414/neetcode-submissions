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
     * @return {void}
     */
    reorderList(head) {
        let arr = [];
        let temp = head;
        while(temp) {
            arr.push(temp);
            temp = temp.next;
        }

        let lastIdx = arr.length - 1;
        let i = 0;
        temp = new ListNode();
        head = temp.next;
        while(i <= Math.floor(lastIdx / 2)) {
            temp.next = arr[i];
            arr[i].next = arr[lastIdx - i];
            arr[lastIdx - i].next = null;
            temp = arr[lastIdx - i];
            i++;
        }

        return head;
    }
}

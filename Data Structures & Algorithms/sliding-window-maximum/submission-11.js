class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let deque = new MaxPriorityQueue(x => x[0]);
        let res = [];
        for(let i = 0; i < nums.length; i++) {
            deque.enqueue([nums[i], i]);
            if(i >= k - 1) {
                while(deque.front()[1] <= i - k) {
                    deque.dequeue();
                }

                res.push(deque.front()[0]);
            }
        }

        return res;


        /*
        let deque = [], res = [];
        for(let i = 0; i < nums.length; i++) {
            if(deque.length && deque[0] <= i - k) deque.shift();
            while(deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
                deque.pop();
            }

            deque.push(i);
            console.log("==========deque=======", deque);

            if(i >= k - 1) {
                res.push(nums[deque[0]]);
            }
        }
        return res;
        */
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        /*
        let slow = nums[0];
        let fast = nums[0];

        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while(slow != fast)

        slow = nums[0];
        while(slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }

        return slow; //fast
        */

        //donot modify the nums, but doing it to register the approach


        for(let num of nums) {
            num = Math.abs(num);
            if(nums[num] < 0) {
                return num
            }

            nums[num] = -nums[num];
        }

        return -1;

    }
}

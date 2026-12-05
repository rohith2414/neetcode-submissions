class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let res = nums[0];
        let l = 0, r = nums.length - 1;

        while(l <= r) {
            let mid = l + Math.floor((r - l) / 2);

            if(nums[l] <= nums[r]) {
                res = Math.min(res, nums[l]);
                return res;
            } else {
                res = Math.min(res, nums[mid]);

                if(nums[l] <= nums[mid]) {
                    l = mid + 1;
                } else {
                    r = mid - 1;
                }
            }
        }

        return res;
    }
}

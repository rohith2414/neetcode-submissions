    class Solution {
        /**
         * @param {number[]} nums1
         * @param {number[]} nums2
         * @return {number}
         */
        findMedianSortedArrays(nums1, nums2) {
            let n1 = nums1.length;
            let n2 = nums2.length;

            if(n1 > n2) return this.findMedianSortedArrays(nums2, nums1);

            let l = 0;
            let requiredOnLeft = Math.floor((n1 + n2 + 1) / 2);

            let r = n1;
            let n = n1 + n2;
            
            while(l <= r) {
                let m1 = Math.floor((l + r) / 2);
                let m2 = requiredOnLeft - m1;

                let l1 = -Infinity;
                let l2 = -Infinity;
                let r1 = Infinity;
                let r2 = Infinity;

                if(m1 < n1) r1 = nums1[m1];
                if(m2 < n2) r2 = nums2[m2];

                if(m1 - 1 >= 0) l1 = nums1[m1 -1];
                if(m2 - 1 >= 0) l2 = nums2[m2 - 1];

                if(l1 <= r2 && l2 <= r1) {
                    if(n % 2 == 1) {
                        return Math.max(l1, l2);
                    } else {
                        return (Math.max(l1, l2) + Math.min(r1, r2) ) / 2;
                    }
                } else {
                    if(l1 >= r2) {
                        r = m1 - 1;
                    } else {
                        l = m1 + 1;
                    }
                }
            }
        }
    }

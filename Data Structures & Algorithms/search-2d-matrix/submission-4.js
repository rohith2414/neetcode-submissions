class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {

        let i = 0, j = matrix.length * matrix[0].length - 1;
        while(i <= j) {
            let mid = i + Math.floor((j - i) / 2);
            let row = Math.floor(mid / matrix[0].length);
            let col = mid % matrix[0].length;

            if(matrix[row][col] > target) {
                j = mid - 1;
            } else if(matrix[row][col] < target) {
                i = mid + 1;
            } else {
                return true;
            }
        }
        return false;



        /*

        let l = 0, r = matrix.length * matrix[0].length - 1;
        while(l <= r) {
            let mid = l + Math.floor((r - l)/2);
            let row = Math.floor(mid / matrix[0].length);
            let col = mid % matrix[0].length;

            if(matrix[row][col] > target) {
                r = mid - 1;
            } else if(matrix[row][col] < target) {
                l = mid + 1;
            } else {
                return true;
            }
        }
        return false;
        */
    }
}

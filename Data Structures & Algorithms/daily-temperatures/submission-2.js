class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let st = [];
        let i = 0;
        let res = Array.from({ length: temperatures.length }, () => 0);
        while (i < temperatures.length) {
            if (!st.length) {
                st.push(i);
            } else {
                while (st.length && temperatures[st[st.length - 1]] < temperatures[i]) {
                    let temp = st.pop();
                    res[temp] = i - temp;
                }

                st.push(i);
            }
            i++;
        }

        return res;
    }
}

class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if(t.length > s.length) return '';
        let map = {};
        for(let i = 0; i < t.length; i++) {
            map[t[i]] = (map[t[i]] || 0) + 1
        }

        let count = 0, j = 0, minLen = Infinity, startIdx = -1;
        for(let i = 0; i < s.length; i++) {
            if(map[s[i]] > 0) {
                count++;
            }

            map[s[i]] = (map[s[i]] || 0) - 1;

            while(count >= t.length) {
                if(minLen > i - j) {
                    minLen = i - j;
                    startIdx = j;
                }

                if(map[s[j]] >= 0) {
                    count--;
                }

                map[s[j]] = map[s[j]] + 1;
                j++;
            }
        }
        return startIdx === -1 ? '' : s.slice(startIdx, startIdx + minLen + 1);
    }
}

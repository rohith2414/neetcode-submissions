class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length > s2.length) return false;

        let s1Arr = Array.from({length: 26}, () => 0);
        for(let i = 0; i < s1.length; i++) {
            s1Arr[s1[i].charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }
        console.log("=========s1Arr=============", s1Arr);
        let j = 0;
        let s2Arr = Array.from({length: 26}, () => 0);
        for(let i = 0; i < s2.length; i++) {
            s2Arr[s2[i].charCodeAt(0) - 'a'.charCodeAt(0)]++;

            if(i - j + 1 > s1.length) {
                s2Arr[s2[j].charCodeAt(0) - 'a'.charCodeAt(0)]--;
                j++;
            }

            let k;
            if(i - j + 1 == s1.length) {
                for (k = 0; k < 26; k++) {
                    if (s2Arr[k] == s1Arr[k]) {
                        continue;
                    } else {
                        break;
                    }
                }
            }

            if(k == 26) return true;
        }

        return false;
    }
}

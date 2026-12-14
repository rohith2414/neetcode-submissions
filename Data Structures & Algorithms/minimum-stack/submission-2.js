class MinStack {
    constructor() {
        this.stack = [];
        this.min = Infinity;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if(!this.stack) {
            this.stack.push(val);
            this.min = val;
        } else {
            if(this.min < val) {
                this.stack.push(val);
            } else {
                this.stack.push(2 * val - this.min);
                this.min = val;
            }
        }
    }

    /**
     * @return {void}
     */
    pop() {
        if(!this.stack) return;

        if(this.stack[this.stack.length - 1] < this.min) {
            let top = this.min;
            this.min = 2 * this.min - this.stack[this.stack.length - 1];
            this.stack.pop();
            return top;
        }

        return this.stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        if(!this.stack) return;
        if(this.stack[this.stack.length - 1] < this.min) {
            let top = this.min;
            return top;
        }
        
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.min;
    }
}

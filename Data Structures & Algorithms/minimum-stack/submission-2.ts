// ["MinStack", "push", 10, "pop", "push", 20, "top", "push", -20, "getMin"]
// [null ,       null,  null,null,  20,    null,-20]

import { Console } from "console";

class MinStack {

    private arr :Array<number>;
    private min : number;
    private minarr : Array<number>;



    constructor(){
        this.minarr = new Array<number>();
        this.arr = new Array<number>();
        this.min =  Number.MAX_SAFE_INTEGER;
        
    }   

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        console.log("puh")
        this.arr.push(val);
        
        if(val < this.min)
         this.min = val;
        
        this.minarr.push(this.min);
    }

    /**
     * @return {void}
     */
    pop(): void {
        console.log("pop")
        this.arr.pop();
        this.minarr.pop();
        if(this.minarr.length != 0)
        {
            this.min = this.minarr[this.minarr.length-1];
            
        }else {
            this.min = Number.MAX_SAFE_INTEGER
        }
        
    }

    /**
     * @return {number}
     */
    top(): number {
        console.log("top")
        return this.arr[this.arr.length -1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        console.log("min")
        return this.min
    }
}

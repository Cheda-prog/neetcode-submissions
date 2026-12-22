class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        let returner : number[][] =[];
        let arr : number[] = [];
 

        const back = (amt :number , count : number , vale : boolean) => {
            if(count >=  nums.length || amt > target)
            {
                return; 
            }
            if(amt === target)
            {   
                arr.push(nums[count]);
                returner.push([...arr]);
                arr.pop();
                return; 
            }
            if(vale){
                 arr.push(nums[count]);
            }
            

            back(amt ,count + 1 , false);   // skip and add nothing 
            back(amt + nums[count], count , true);  // add itself
            if(vale )
                arr.pop();
            
        };
        back(0 , 0, false);

        return returner; 
    }
}

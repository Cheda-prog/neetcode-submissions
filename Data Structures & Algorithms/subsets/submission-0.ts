class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {

        let returner : number[][] = [];
        let size = nums.length; 
    //    let map = new Set<string>();


        const backTrack = (arr : number[] , count : number) => {
            
            if(count  === size )
            {
               
                 returner.push([...arr]);
                  return; 
            }


/*             if(!map.has(arr.toString()))
            {
               
                map.add(arr.toString());
            }  */
    
            //returner.push(arr);
            backTrack(arr , count +1); 
            arr.push(nums[count]); 
            backTrack(arr , count +1 );
            arr.pop();

            return;
        }
        backTrack(new Array<number>, 0);


        return returner;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let i =0 ;
        let j= nums.length-1; 
        while (i<=j)
        {
            let mid = Math.floor((i+j)/2); 
            if(nums[mid]===target) return mid ; 
            else if(target>nums[mid])
            {
               i=mid+1 ; 
            }
            else{
              j=mid-1; 
            }

        }
        return -1; 
    }
}

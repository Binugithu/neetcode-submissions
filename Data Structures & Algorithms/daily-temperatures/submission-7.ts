class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const n = temperatures.length; 
        let stack:[number,number][]=[]; 
        let res:number[]=new Array(n).fill(0); 
        for(let i=0;i<n;i++)
        {
            while(stack.length>0 && temperatures[i]>stack[stack.length-1][1])
            {
               res[stack[stack.length-1][0]]=i-stack[stack.length-1][0]; 
               stack.pop();  
            }
             stack.push([i,temperatures[i]]);
            
        }
        let len = stack.length; 
        for(let i=0;i<len; i++)
        {
            res[stack[stack.length-1][0]]=0; 
            stack.pop(); 
        }
        return res; 


        
    }
}

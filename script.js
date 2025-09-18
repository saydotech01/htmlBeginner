/**
 * @param {Object|Array} obj
 * @return {Object|Array}
 */
/**
 * 
 * @param {iption
Editorial
Editorial
Solutions
Solutions
Submissions
Submissions


Code
Testcase
Testcase
Test Result
2705. Compact Object
Medium
premium lock icon
Companies
Given an object or array obj, return a compact object.

A compact object is the same as the original object, except with keys containing falsy values removed. This operation applies to the object and any nested objects. Arrays are considered objects where the indices are keys. A value is considered falsy when Boolean(value) returns false.

You may assume the obj is the output of JSON.parse. In other words, it is valid JSON.

 

Example 1:

Input: obj = [null, 0, false, 1]
Output: [1]
Explanation: All falsy values have been removed from the array.
Example 2:

Input: obj = {"a": null, "b": [false, 1]}
Output: {"b": [1]}
Explanation: obj["a"] and obj["b"][0] had falsy values and were removed.
Example 3:

Input: obj = [null, 0, 5, [0], [false, 16]]
Output: [5, [], [16]]
Explanation: obj[0], obj[1], obj[3][0], and obj[4][0] were falsy and removed.
 

Constraints:

obj is a valid JSON object
2 <= JSON.stringify(obj).length <= 106} obj 
 */
var compactObject = function(obj) {
   if(Array.isArray(obj)){
     console.log(obj.filter(Boolean).map(compactObject))
   }else if(obj != null && typeof obj == "object"){
     const result = {}
     for(const [key, value] of Object.entries(obj)){
        if(Boolean(value)){
            result[key] = compactObject(value) 
        }
        
     }
     console.log(result)
   }
   console.log(obj)
};

// compactObject([null, 0, false, 1])
compactObject({"a": null, "b": [false, 1]})



// Description
// Submissions
// You are given an integer array cost where cost[i] is the cost of ith step on a staircase. Once you pay the cost, you can either climb one or two steps.

// You can either start from the step with index 0, or the step with index 1.

// Return the minimum cost to reach the top of the floor.

 

// Example 1:

// Input: cost = [10,15,20]
// Output: 15
// Explanation: You will start at index 1.
// - Pay 15 and climb two steps to reach the top.
// The total cost is 15.

/**
 * @param {number[]} cost
 * @return {number}
 */
var minCostClimbingStairs = function(cost) {
    const n = cost.length;
    // dp[i] = min cost to reach step i
    let dp = new Array(n + 1).fill(0);

    for (let i = 2; i <= n; i++) {
        dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
    }

    return dp[n];++cost
};

// You are given a 2D integer array tasks where tasks[i] = [si, ti].

// Each [si, ti] in tasks represents a task with start time si that takes ti units of time to finish.

// Return the earliest time at which at least one task is finished.

// Note: Please do not copy the description during the contest to maintain the integrity of your submissions.
/**
 * @param {number[][]} tasks
 * @return {number}
 */
var earliestTime = function(tasks) {
    let minfinish = tasks[0][0] + tasks[0][1]
    for(let i=0; i<tasks.length; i++){
        const[s, t] = tasks[i]
        const finish = s+t
        if(finish < minfinish){
            minfinish = finish
        }
    }
    return minfinish
};
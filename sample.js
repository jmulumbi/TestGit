function mostUrgent(tickets,n){
    //Edge case to check whether the length of the array is less than n 
    //If so then false 
    //Spreading the array into a copy
    const copy = [...tickets]
    //Sorting the copied array
    const top = copy.sort((a,b)=> a.priority - b.priority)


    //Returning the n tickets
    return top.slice(0,n)
}




const tickets = [
  { id: 1, priority: 3 },
  { id: 2, priority: 1 },
  { id: 3, priority: 2 },
  { id: 4, priority: 5 },
  { id: 5, priority: 1 },
];


//Three test calls, including n larger than the array and 
console.log(mostUrgent(tickets,7))
//Expected
// // [
//   { id: 2, priority: 1 },
//   { id: 5, priority: 1 },
//   { id: 3, priority: 2 },
//   { id: 1, priority: 3 },
//   { id: 4, priority: 5 }
// ]
//Actual 
// [
//   { id: 2, priority: 1 },
//   { id: 5, priority: 1 },
//   { id: 3, priority: 2 },
//   { id: 1, priority: 3 },
//   { id: 4, priority: 5 }
// ]
//One with tied priorities, using the sample array from before.
console.log(mostUrgent(tickets,5)) //
//Expected
// // [
//   { id: 2, priority: 1 },
//   { id: 5, priority: 1 },
//   { id: 3, priority: 2 },
//   { id: 1, priority: 3 },
//   { id: 4, priority: 5 }
// ]
//Actual 
// [
//   { id: 2, priority: 1 },
//   { id: 5, priority: 1 },
//   { id: 3, priority: 2 },
//   { id: 1, priority: 3 },
//   { id: 4, priority: 5 }
// ]
//For each, write the expected output first and the actual output after running it.
//Your answer on point 2: keep the guard or remove it, and why.
//I would remove my edge case because nothing happens if I was to return a slice where n is larger than the length of the array 
console.log(mostUrgent(tickets,2))
console.log([1,2,3].slice(0, 10))

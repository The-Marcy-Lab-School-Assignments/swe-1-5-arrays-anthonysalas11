const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront === false) {
    arr.push(value)

  } else {
    arr.unshift(value)
  }

};


/*

// if isFront is true add value to front of array
// if false then add value to back of array

input:
arr -> [1,2,20]
val -> 's'
isFront -> true

output:


*/

const reverseString = (string) => {

  let newArr = string.split("")
  let reversed = newArr.reverse()
  let finalString = reversed.join("")


  return reversed.join("")

};


const newArrayFullOf = (value, numOfValue) => {
  let arr = []
  for (let i = 1; i <= numOfValue; i++) {
    arr.push(value)
  }
  return arr;
};

const insertIntoMiddle = (arr, value) => {
  return arr.splice(Math.floor(arr.length / 2), 0, value);

};

console.log(insertIntoMiddle([1, 2, 3, 4, 5]), 1, 10)


const deleteFromMiddle = (arr) => {
  return arr.splice(Math.floor(arr.length / 2), 1);

};

const isRightIndex = (arr, value, index) => {
  if (arr[index] === value) {
    return true
  }
  return false
};

const roundAllNumsDown = (arr) => {
  newArr = []
  for (let i = 0; i < arr.length; i++) {
    let newNum = Math.floor(arr[i])
    newArr.push(newNum)
  }

  return newArr
};

const getAllYCoordinates = (arrOfCoords) => {
  const arr = []
  for (let i = 0; i < arrOfCoords.length; i++) {
    arr.push(arrOfCoords[i][1])
  }
  return arr
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};

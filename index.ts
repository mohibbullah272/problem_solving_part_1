// 1.Task: Array Filtering and Mapping

interface Person {
name:string;
age:number;
gender: "male"|"female"
}

const peoples:Person[]=[
    {name:"Sabbir Rahman",age:20,gender:"male"},
    {name:"Rohim Shaheb",age:23 ,gender:"male"},
    {name:"farzana",age:25,gender:"female"},
    {name:"aklima",age:18,gender:"female"}
]


const getMale = (peoples:Person[])=>{
    const filteredGender = peoples.filter(peoples => peoples.gender ==="male" )
    .map(peoples => peoples.name)
    return filteredGender
}

console.log(getMale(peoples))


// 2.Task: Object Manipulation

type Book = {
    title: string;
    author: string;
    year: number;
  };
  

  const books: Book[] = [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
    { title: '1984', author: 'George Orwell', year: 1949 },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 }
  ];
  

  function getBookTitles(books: Book[]): string[] {
    return books.map(book => book.title);
  }
  
  console.log(getBookTitles(books));



// 3.Task: Function Composition

const square = (num: number): number => num * num;
const double = (num: number): number => num * 2;
const addFive = (num: number): number => num + 5;


const squareDoubleAddFive = (num: number): number => {
  const squared = square(num);
  const doubled = double(squared);
  return addFive(doubled);
};


console.log(squareDoubleAddFive(3)); 


// 4.Task: Sorting Objects

type Car = {
    make: string;
    model: string;
    year: number;
  };
  

  const cars: Car[] = [
    { make: 'Toyota', model: 'Camry', year: 2020 },
    { make: 'Honda', model: 'Civic', year: 2018 },
    { make: 'Ford', model: 'Mustang', year: 2022 }
  ];
  

  function sortCarsByYear(cars: Car[]): Car[] {
    return [...cars].sort((a, b) => a.year - b.year);
   
  }
  
  console.log(sortCarsByYear(cars));




//   5.Task: Find and Modify

  type Person2 = {
    name: string;
    age: number;
  };
  

  const people2: Person2[] = [
    { name: 'shumon', age: 25 },
    { name: 'karim', age: 30 },
    { name: 'Rahim', age: 35 }
  ];
  

  function updateAge(people: Person2[], name: string, newAge: number): Person2[] {
    return people.map(person => 
      person.name === name 
        ? { ...person, age: newAge } 
        : person
    );
  }
  
  console.log(updateAge(people2, 'shumon', 25));


// 8. Task: Unique Values


  const duplicateValue = [1,1,1,2,2,3,4,5,8,8,7,77,9,9,9]
  
  function getUniqueNumbers(nums: number[]): number[] {
    return [...new Set(nums)];
  }


console.log(getUniqueNumbers(duplicateValue))



const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


function sumEvenNumbers(nums: number[]): number {
  return nums.reduce((sum, num) => {
    if (num % 2 === 0) {
      return sum + num;
    }
    return sum;
  }, 0);
}

console.log(sumEvenNumbers(numbers));


// 7. Task: Leap Year Checker


function isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }
  

  console.log(isLeapYear(2020));
  console.log(isLeapYear(2021)); 
  console.log(isLeapYear(1900)); 
  console.log(isLeapYear(2000)); 
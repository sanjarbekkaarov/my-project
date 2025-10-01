// for
// for in
// for Of
// while
// do while

let number = [1,2,4,6,8,3,6,9]

// // for(let i = 0; i < number. length; i++) {
// //     console.log(number[i]);
// }

// for(let value of number) {
//     if(value == 4) 
//         continue;
    
       
  
//     console.log(value);}

    // let user = {name: "Orozbek" , age: 18,student: false}

    // for(let key in user) {
    //     if(key == "age") continue
    //     console.log(user [key]);
    // }

    // let i = 0;

    // while(i < 3) {
    //     console.log(i);
    //     i++;
    // }

    let array = []

    for(let i = 1; i <= 100; i++) {
        array.push(i)
    }

    console.log(array);
    let count = 0

    // for(let i = 0; i < array.length; i++){
    //     count++
    //     if(array[i] == 76) {
    //         console.log(array[i]);
    //         break;
    //     }

    // }

    function findNumber(a, arr) {
        let left = 0;
        let right = arr.length - 1;

        while(left <= right) {
            let mid = Math.floor((left + right) / 2)

            count++

            if(arr[mid] == a) {
                return mid
            } else if(arr[mid] < a) {
                left = mid + 1;  
            } else {
                right = mid - 1
            }
        }
        return-1
    }

    let result = findNumber(31, array)

    console.log(result);

    console.log(count, "count");
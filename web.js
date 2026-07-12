// // // for(let i = 1; i <= 100; i++){
// // //     let text = "";
// // //     if(i % 3 === 0){
// // //         text += "Fizz";
// // //     }
// // //     if(i % 5 === 0){
// // //         text += "Buzz";
// // //     }
// // //     if(text === ""){
// // //         text = i;
// // //     }
// // //     const li = document.createElement("li");
// // //     li.innerText = text;
// // //     document.body.append(li);
// // let url = "https://jsonplaceholder.typicode.com/todos";
// // //  console.log(url);

// // const list = document.querySelector("#list");
// // //fetch ek promise hai
// // fetch(url).then((data) => {
// //     return data.json();
    
// // }).then((data) => {
// //   //  console.log(data);

// //   for( let i=0;i<data.length;i++){
// //     //console.log(dta[i].title);

    
// //   }
// // })
// // .catch((err) => {
// //     console.log(err);
// // })

 

// let url = "https://jsonplaceholder.typicode.com/todos";

//  const list = document.querySelector("#list")
//  const btn = document.querySelector("button");
// function addTasTokList (data){ 
//     for( let i=0; i<data.length; i++){
//       console.log(data[i].tittle);
//       const li = document.createElement("li");
//       li.innerText = data[i].tittle;
//       list.appendChild(li);
//    }
// }

// let xhr = new XMLHttpRequest();

// xhr.addEventListener("click",() =>{
//   xhr.send();
// })


// xhr.onload = (data) =>{
//   console.log(data);
// }

// xhr.onerror = (err) =>{
//   console.log(err);

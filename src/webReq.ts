// // import axios  from 'axios'
// // import {AxiosResponse} from axios;
// interface Todo {
//     userId: string,
//     id: number,
//     title: string,
//     completed: boolean
// }
// //Axios hamary generics hoty hain
// //Axios jab web request karta hai k to saara response hum AxiosResponse sy lay sakty hain
// const fetchData= async ()=>{
//     try{
//         // const response : AxiosResponse<Todo> = await axios.
//         get(
//             "https://jsonplaceholder.typicode.com/todos/1"
//         );
//         console.log(response.data);
        
//     }
//     catch(error : any){
//         if(axios.isAxiosError(error)){
//             console.log("Axios Error ", error.message);
//             if(error.response){
//                 console.log(error.response.status);
//             }
//         }
//     }
// } 

// // {
// //     "userId": 1,
// //     "id" : 1,
// //     "title" : "delectus aut autem"
// //     "completed" : false
// // }
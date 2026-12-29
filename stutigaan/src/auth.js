import { AsyncStorage } from "react-native"
import { API_URL } from "./API_URL"


export const login = (data) =>{


   return new Promise((resolve , reject)=>{
    
        fetch(API_URL + 'login.php',{
            method:'POST',
            body:data,
            headers:{
                'Content-Type':'multipart/form-data'
            }
        })
        .then(res => {
            console.log(res);
            return res.json();
        }
            )
        .then(result=>{
            console.log(result);
            if(result?.success == true){
                
                AsyncStorage.setItem('user' , JSON.stringify(result.user[0]))
                .then(val=>{
                    resolve(result.user[0])
                    // console.log('one');
                })
                .catch(er=>{
                    // console.log('two');
                    reject(er)
                })
            }
            else{
                reject(result)
            }

            // resolve(result)

        })
        .catch(e=>{
            reject(e)
        })
        





    })



    
}
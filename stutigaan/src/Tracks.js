
import {API_URL} from  './API_URL'
import TrackPlayer from 'react-native-track-player'

export const get_Track = category =>{

    console.log('get track () ');
    let data = new FormData();
    data.append('category' , category);
    fetch(API_URL + 'get_tracks.php',{
        body:data,
        method:'POST',
        
    })
    .then(res => res.json())
    .then(resjson =>{

        if(resjson.error == '0'){
            TrackPlayer.add(resjson.data);
            console.log('track added' , resjson.count);

        }
        else{
            console.log('something went wrong')
        }

    })
    .catch(error =>{
        console.log(error.toString());
        console.log('error in get tracks ');
    })


}
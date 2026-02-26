import axios from 'axios'
import { useEffect, useState } from 'react';
function ImageContainer(){
    const [userData,setUserData]=useState([])
    const [index,setIndex]=useState(1)
    const [load,setLoad]=useState(true)

    async function getData(){
        setLoad(true)
        const respone=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
        setUserData(respone.data)
        setLoad(false)
    }
    useEffect(function(){
        getData()
    },[index])
    let printUserData
    if(load){
        printUserData=(
            <div className="flex flex-col items-center mt-20">
            <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xl mt-5">Loading Images...</p>
        </div>
        )
    }
    else if(userData.length>0){
        printUserData=userData.map((item,idx)=>{
            return (
                <div key={idx}>
                    <img src={item.download_url} className='h-50 w-50 object-cover'/>
                    <p className='text-lg font-bold'>{item.author}</p>
                    
                </div>
            )
        })
    }

    return(
        <div className=" flex flex-col justify-center items-center w-full h-full text-white">
            
            <div className='flex flex-wrap gap-5 w-full justify-center'>
                {printUserData}
                
            </div>
            {!load && (
                <div className='flex'>
                <button className=' bg-amber-300 text-black rounded p-2 w-30 text-lg m-2 active:scale-95 cursor-pointer' onClick={()=>{
                    if (index>1){
                        setIndex(index-1)
                    }        
                }}>Prev</button>
                <p className='text-xl font-bold m-2'>Page {index}</p>
                <button className=' bg-amber-300 text-black rounded p-2 w-30 text-lg m-2 active:scale-95 cursor-pointer'
                onClick={()=>{
                    setIndex(index+1)
                }}>Next</button>
            </div>
            )}
            
        </div>
    )
}
export default ImageContainer
import {useEffect,useState} from 'react';

const [countries,setCountries]=useState();

export default function Page1(){

     const API_URL='https://restcountries.com/v3.1/all?fields=name,flags';

     useEffect(function(){
        fetchCountries();
     },
    []);

    async function fetchCountries(){
        try{
            const 
        }
    }
    return(
        <p>This page has logic</p>
    );
}    
    
    

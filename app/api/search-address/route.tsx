import { headers } from "next/headers";
import { NextResponse } from "next/server";
const BASE_URL = `https://api.mapbox.com/search/searchbox/v1/suggest?q={searchText}`

export async function GET(request:any){
    
    const {searchParams} = new URL (request.url);
    const searchText=searchParams.get('q');

    const accessToken = process.env.MAPBOX_ACCESS_TOKEN;
    
    const res=await fetch(BASE_URL + '?q='+searchText+'?=language=en&limit=5&session_token=[3b0e6772-01db-454c-be67-e91fd166fcea]&country=US'
         
        +"&access_token=" + process.env.MAPBOX_ACCESS_TOKEN,
    {
        headers:{
            "Content-Type":"application/json"
        }
    })
    const searchResult=await res.json();
     return NextResponse.json({searchResult})
}
import { useState } from 'react'

import TopRated from "../sections/MovieListings/TopRated";
import MovieListings from "../sections/MovieListings/MovieListings";
import CarouselSection from "../sections/Carousel/CarouselSection";

console.log("Catalog Page")

function Landing() {
    const [banner,setBanner]= useState("none");

    setInterval(()=>
    {   if (sessionStorage.getItem("banner")!=""){
        setBanner(`https://media.themoviedb.org/t/p/original/${sessionStorage.getItem("banner")}`)
    
    }else{
        setBanner('none')
    }})
    return (
        <>
            <div className="backframe">
                {(banner=="none")&&
                <CarouselSection ></CarouselSection>
                }
                <img src={banner} alt="" className='special' />
                 
            </div>

            <div className="set-frame">

                <TopRated title={"trending"} />
                <MovieListings title={"top_rated"} />
                <MovieListings title={"now_playing"} />
                <MovieListings title={"upcoming"} />
                <MovieListings title={"popular"} />

            </div>

        </>
    )
}

export default Landing

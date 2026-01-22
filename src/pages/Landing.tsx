
import Hero from "../sections/Hero/Hero"
import TopRated from "../sections/MovieListings/TopRated"
import FaQ from "../sections/FaQ/FaQ"
console.log("Landing Page")
function Landing(){
   
        return (
            <>
                <Hero />
                <TopRated title={"trending"} />
                <FaQ />
            </>
        )
    }

export default Landing

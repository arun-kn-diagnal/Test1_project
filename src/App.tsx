import Footer from './components/Footer/Footer'
import Landing from './pages/Landing';
import Catalog from './pages/Catalog'

import Search from './pages/SearchPage/SearchCatalog';
// Import Whyusfrom './sections/WhyUs/WhyUs'))

import MoviesDetails from './sections/Movie/movieDetail'
import Headers from './components/Header/Header'
import VideoPlayer from './sections/videoPlayer/VideoPlayer'
import MoviePlayer from './sections/videoPlayer/MoviePlayer'

import SignUp from './sections/SIgn/SignUp'
import Signin from './sections/SIgn/Signin'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageNotFound } from './pages/notFound/PageNotFound';
import './App.css'

// import { Affix } from 'antd';
function App() {
  // Import  top: number = 0;
  console.log("1");

  
  // const videoUrl = "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4";
  return (
    <>

      <BrowserRouter>
        {/* <Affix offsetTop={top}>
          <Headers />
        </Affix> */}
        <Headers />
        <Routes>


          <Route path="/" element={
            <Landing />}>

          </Route>

          <Route path="/movies" element={
            <>
              <Catalog />
            </>
          }></Route>
          <Route path="/movies/:id" element={<MoviesDetails />} />

        
          <Route path="*" element={
            <PageNotFound />
          } />
          <Route path="watch/:id" element={
            < VideoPlayer />
          } />

          <Route path="/signup" element={
            <SignUp></SignUp>
          } />
          <Route path='signin' element={
            <Signin></Signin>
          }/>

          <Route path="/video/:id" element={
            
             <MoviePlayer />
             
          }
          />

          <Route path='/Search' element={<Search/>}/>
        </Routes>


      </BrowserRouter>


      <Footer />


    </>
  )
}

export default App

import Footer from './layouts/Footer/Footer'
import Headers from './layouts/Header/Header'

import Landing from './pages/Landing';
import Catalog from './pages/Catalog'

import Search from './pages/SearchPage/SearchCatalog';
import MoviesDetails from './sections/Movie/movieDetail'
import VideoPlayer from './sections/videoPlayer/VideoPlayer'
import MoviePlayer from './sections/videoPlayer/MoviePlayer'

import SignUp from './sections/SIgn/SignUp'
import Signin from './sections/SIgn/Signin'

import { HashRouter, Routes, Route } from 'react-router-dom';
import { PageNotFound } from './pages/notFound/PageNotFound';
import './App.css'

function Router() {
    return (
        <>
            <HashRouter>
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
                    } />
                    <Route path="/video/:id" element={
                        <MoviePlayer />
                    }
                    />
                    <Route path='/Search' element={<Search />} />
                </Routes>
            </HashRouter>
            <Footer />
        </>
    )
}

export default Router

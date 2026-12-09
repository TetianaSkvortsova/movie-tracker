import './App.css';
import {Layout} from 'antd';
import {AppHeader} from "./components/Header/Header.tsx";
import {useEffect} from "react";
import {useAppDispatch} from "./store/hooks.ts";
import {fetchMovies} from "./store/moviesSlice.ts";
import {fetchGenres} from "./store/genresSlice.ts";
import {MovieDetails} from "./components/MovieDetails/MovieDetails.tsx";
import {Routes, Route} from "react-router";
import {Navigate} from "react-router";
import {CatalogPage} from "./pages/CatalogPage/CatalogPage.tsx";
import {MyListsPage} from "./pages/MyLists/MyListsPage.tsx";
import {fetchWeeklyTrends} from "./store/bannerSlice.ts";

function App() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const loadData = async () => {
            await dispatch(fetchGenres());
            dispatch(fetchWeeklyTrends());
            dispatch(fetchMovies({pageNum: 1, isLoadMore: false}));
        };
        loadData();
    }, [dispatch]);

    return (
        <>
            <Layout className="min-h-screen bg-slate-950">
                <AppHeader/>
                <Routes>
                    <Route path="/" element={<CatalogPage/>}/>
                    <Route path="/my-lists" element={<MyListsPage/>}/>
                    <Route element={<Navigate replace to="/"/>} path="*"/>
                </Routes>
                <MovieDetails/>
            </Layout>
        </>
    )
}

export default App

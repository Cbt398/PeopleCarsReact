import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './Pages/HomePage';
import AddPersonPage from './Pages/AddPersonPage';
import AddCarPage from './Pages/AddCarPage';
import DeleteCarsPage from './Pages/DeleteCarsPage';

function App() {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/addPerson' element={<AddPersonPage />} />
                <Route path='/addCar/:id' element={<AddCarPage />} />
                <Route path='/deleteCars/:id' element={<DeleteCarsPage />} />
            </Routes>
        </Layout>
    )
}

export default App;
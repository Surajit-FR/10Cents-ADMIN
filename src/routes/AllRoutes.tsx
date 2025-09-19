import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/others/Dashboard';
import Customers from '../pages/others/Customers';
import HelpCenter from '../pages/others/HelpCenter';
import Profile from '../pages/others/Profile';
import IpLogs from '../pages/others/IpLogs';
import Uploads from '../pages/others/Uploads';
import Contents from '../pages/others/Contents';
import Blogs from '../pages/others/Blogs';
import Bookings from '../pages/others/Bookings';

const AllRoutes = (): JSX.Element => {

    return (
        <>
            <Routes>
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/customers' element={<Customers />} />
                <Route path='/help-center' element={<Bookings />} />
                <Route path='/profile/:id' element={<Profile />} />
                <Route path='/logs' element={<IpLogs />} />
                <Route path='/upload' element={<Uploads />} />
                <Route path='/contents' element={<Contents />} />
                <Route path='/blogs' element={<Blogs />} />
                {/* <Route path='/profile/' element={<Profile />} /> */}
            </Routes>
        </>
    );
};

export default AllRoutes;
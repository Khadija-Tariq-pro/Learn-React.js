import {useState , useEffect} from 'react';
import {useDispatch} from 'react-redux';
import authservice from '../Appwrite/auth.js';
import {login , logout} from "../Store/Authslice.js";
import {Header, Footer} from '../Components/index.js';
import {Outlet} from 'react-router-dom';

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const user = await authservice.getCurrentUser();
        if (user) {
          dispatch(login(user));
        }
        else{
          dispatch(logout());
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setLoading(false);
      }
    };
    checkAuthStatus();
  }, [dispatch]);

  return !loading ? (
    <div className="min-h-screen flex flex-col bg-[#090a0c]">
        <Header />

        <main className="flex-1">
            <Outlet />
        </main>

        <Footer />
    </div>
) : null
}

export default App

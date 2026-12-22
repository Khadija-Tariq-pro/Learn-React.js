import React from 'react'
import {Container, LogoutBtn} from '/Components/index.js';
import {Link, useNavigate} from 'react-router-dom';
import {useSelector} from 'react-redux';

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
     {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ];
  return (
    
<header className="bg-[#090a0c] text-white shadow-lg sticky top-0 z-50">
  <Container>
    <nav className="flex items-center justify-between py-4">

      {/* Blogsy Logo */}
      <div className="mr-4">
        <Link to="/" className="text-2xl font-serif font-bold tracking-wide">
          Blog<span className="text-teal-400">sy</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-2 ml-auto">

        {navItems.map((item) =>
          item.active ? (
            <li key={item.name}>
              <button
                onClick={() => navigate(item.slug)}
                className="px-5 py-2 text-sm text-gray-300 rounded-full hover:bg-teal-500/10 hover:text-teal-400 transition-all duration-200 cursor-pointer"
              >
                {item.name}
              </button>
            </li>
          ) : null
        )}

        {/* Logout Button */}
        {authStatus && (
          <li className="ml-3">
            <LogoutBtn />
          </li>
        )}

      </ul>
    </nav>
  </Container>
</header>

  )
}

export default Header

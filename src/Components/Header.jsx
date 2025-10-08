   import React from 'react';
   import { Link } from 'react-router-dom';

   const Header = () => {
     return (
       <header style={{ padding: '1rem', backgroundColor: '#f0f0f0', marginBottom: '1rem' }}>
         <nav>
           <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem', padding: 0 }}>
             <li>
               <Link to="/">Buscador de CEP</Link>
             </li>
             <li>
               <Link to="/profile">Profile Card</Link>
             </li>
           </ul>
         </nav>
       </header>
     );
   };

   export default Header;
   
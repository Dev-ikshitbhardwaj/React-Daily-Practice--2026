import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <div>
        <ul>
          <li>
            <NavLink to="/homepage">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            {/* //Request Parameter */}
            <NavLink to="/profile/Ikshit bhardwaj/Student/ikshitrajbhar@gmail.com">
              Profile
            </NavLink>
          </li>
          <li>
            {/* query Parameter or Search Parameters */}
            <NavLink to="/contactus?name=ikshit&email=ikshitrajbhar@gmail.com&phone=8948940344">
              Contact us
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

// import React from "react";
// import { NavLink } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <>
//       <div>
//         <ul>
//           <li>
//             <NavLink to="/homepage">Home</NavLink>
//           </li>
//           <li>
//             <NavLink to="/about">About</NavLink>
//           </li>
//           <li>
//             <NavLink to="/profile">Profile</NavLink>
//           </li>
//           <li>
//             <NavLink to="/contactus">Contact us</NavLink>
//           </li>
//         </ul>
//       </div>
//     </>
//   );
// }

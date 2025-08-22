import {NavLink} from "react-router";

export default function CreateIcon(){
  return(
  <NavLink to="/create">
    <div className="bg-gray-500 rounded-full pt-0.5 pb-2 px-3 border absolute w-fit -mt-20 right-8 flex items-center">
        <span className="text-5xl text-white cursor-pointer">+</span>
    </div>
  </NavLink>
  )
}
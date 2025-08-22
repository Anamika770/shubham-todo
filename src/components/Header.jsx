import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header({ status, setStatus, list, setList }) {

  const navCss ="text-white transition-all duration-300 active:text-orange-500";
  const navigate = useNavigate();
  const [notificationOpen, setNotificationOpen] = useState(false);

  const handleStatusChange = (event) => {
    const value = event.target.value;
    navigate(value === "show" ? "/" : `/${value}`); 
    setStatus(value);
  };

  const handleDontRemind = (id) => {
    const updatedList = list.map((item) =>
      item.id === id ? { ...item, notify: "D" } : item
    );
    setList(updatedList)
    localStorage.setItem('list', JSON.stringify(updatedList))
  };

  const notifications = list?.filter((item) => item.notify === "Y") || [];

  return (
    <div className="relative flex items-center py-2 px-4 bg-blue-950 rounded-t-xl">
      <NavLink to="/">
        <span className="text-2xl font-bold mr-auto text-white cursor-pointer">
          To-Do
        </span>
      </NavLink>

      <div className="ml-auto flex flex-row space-x-4 items-center">
        <button
          onClick={() => setNotificationOpen(!notificationOpen)}
          className={`${navCss} cursor-pointer`}
        >
          <i className="fa-solid fa-bell"></i>
        </button>

        <select
          className="border-2 bg-white ml-auto py-2 px-3 cursor-pointer text-gray-600 rounded-lg"
          value={status}
          onChange={handleStatusChange}
        >
          <option value="show">Active List</option>
          <option value="archive">Archive List</option>
          <option value="done">Done List</option>
        </select>
      </div>

      {notificationOpen && (
        <div className="absolute w-[60%] right-5 top-16 h-fit p-2 bg-white border-2 rounded-md z-50 flex-col space-y-2 max-h-[350px] overflow-y-scroll">
          {notifications.length === 0 ? (
            <div className="text-center font-bold text-gray-400 py-4">
              No Existing List...
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className="flex flex-row w-full p-2 items-center bg-gray-400 rounded-xl"
              >
                <div className="flex flex-col space-y-2 w-[70%] mr-auto">
                  <span>{item.name}</span>
                  <span className="text-[10px] font-extrabold">
                    Due-Date : {item.date}
                  </span>
                </div>
                <button
                  className="w-fit p-1.5 h-fit text-[10px] bg-blue-800 text-white font-bold rounded-md"
                  onClick={() => handleDontRemind(item.id)}
                >
                  Don't remind
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Header;

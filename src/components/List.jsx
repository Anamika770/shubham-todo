import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { useState } from "react";

export function List({ list, status, delFunc, deletefunc }) {
  const styleBtn = "text-[10px] font-semibold`";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`js-element-${
        list.id
      } flex flex-col px-2 w-full border rounded-md relative transition-all duration-2500 ${
        list.notify === "Y" ? "bg-gray-200" : ""
      } ${list.notify === "D" ? "text-gray-400" : ""}`}
    >
      <div className="flex ml-auto items-center space-x-3">
        <span className="text-[8px] font-bold">{list.date}</span>
        <button
          className=" flex text-xl cursor-pointer bg-gray-200 mt-1 pb-2.5 px-3 rounded-full hover:bg-gray-400"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </button>
      </div>

      <div className="flex flex-col">
        <span className="mr-auto p-1 text-xl">{list.name}</span>
      </div>

      <div className="flex p-1 text-[8px] font-bold">
        <span className="mr-auto">
          {dayjs(list.currDate).format("DD-MM-YYYY")}
        </span>
      </div>

      <div
        className={`js-each-${list.id} js-show-${
          list.id
        } absolute w-fit p-1 right-12 mt-1 rounded-md flex-col border text-center space-x-1 space-y-0.5 ${
          menuOpen ? "flex" : "hidden"
        } bg-gray-100 border-gray-300`}
      >
        <button
          className={`${styleBtn} hover:text-gray-500`}
          onClick={() => delFunc(status === "archive" ? "show" : "archive")}
        >
          {status === "archive" ? "UN-ARCHIVE" : "ARCHIVE"}
        </button>

        <button
          className={`${styleBtn} hover:text-red-600`}
          onClick={deletefunc}
        >
          DELETE
        </button>

        <button
          className={`${styleBtn} hover:text-green-500`}
          onClick={() => delFunc(status === "done" ? "show" : "done")}
        >
          {status === "done" ? "UNDO" : "DONE"}
        </button>

        {status === "show" && (
          <Link to={`edit/${list.id}`} className="-mt-2">
            <button className={`${styleBtn} hover:text-gray-500`}>EDIT</button>
          </Link>
        )}
      </div>
    </div>
  );
}

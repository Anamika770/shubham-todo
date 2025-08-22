import { useState, useEffect } from "react";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import MainRoutes from "./routes/MainRoutes";
import Header from "./components/Header";

function App() {
  dayjs.extend(isSameOrAfter);
  const [list, setList] = useState(
    JSON.parse(localStorage.getItem('list')) || []
  );
  let [status, setStatus] = useState('show');

  console.log(list);

  function checkDue(list, setList) {
    const addDays = dayjs().add(5, "days");
    
    const updatedItem = list.map((item) => {
      const dueDate = dayjs(item.date);
      if (addDays.isSameOrAfter(dueDate) && item.notify === "N") {
        // item.notify = "Y";
        return { ...item, notify: "Y" };  // mark as notify
      }
    });
    setList(updatedItem);
    localStorage.setItem("list", JSON.stringify(updatedItem));
  }

  useEffect(() => {
    checkDue(list,setList);
  }, []);

  return (
    <>
      <div className="max-w-[500px] mx-auto my-7 p-3 rounded-2xl relative bg-blue-400">
        <Header  list={list} setList={setList} status={status} setStatus={setStatus} />
        <MainRoutes
          status={status}
          setStatus={setStatus}
          setList={setList}
          list={list}
        />
      </div>
    </>
  );
}

export default App;

import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/Homepage";
import TaskCreatePage from "../pages/TaskCreatePage";

const MainRoutes = ({list, setList, status, setStatus}) => {
  return (
    <Routes>
      <Route
        index
        element={<HomePage list={list} setList={setList} status={status} setStatus={setStatus} />}
      />

      <Route
        path="/:listStatus"
        element={<HomePage list={list} setList={setList} status={status} setStatus={setStatus} />}
      />

      <Route
        path="create"
        element={<TaskCreatePage list={list} setList={setList} />}
      />

      <Route
        path="edit/:listId"
        element={
          <TaskCreatePage
            list={list}
            setList={setList}
          />
        }
      />
    </Routes>
  );
};

export default MainRoutes;

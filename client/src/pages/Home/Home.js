// client/src/pages/HomePage.js
import React, { useEffect, useState } from "react";
import Navbar from "../../components/Layout/Navbar";
import PopModal from "../../components/PopModal";
import TodoServices from "../../Services/TodoServices";
import Card from "../../components/Card/Card";
import Spinner from "../../components/Spinner";

const HomePage = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [allTask, setAllTask] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);

  const userData = JSON.parse(localStorage.getItem("todoapp"));
  const userId = userData?.user?.id;
  const token = userData?.token;

  const getUserTask = async () => {
    setLoading(true);
    try {
      const { data } = await TodoServices.getAllTodo(userId, token);
      setLoading(false);
      setAllTask(data?.todos || []);
      setFilteredTasks(data?.todos || []);
    } catch (error) {
      setLoading(false);
      console.error("Fetch Task Error:", error);
    }
  };

  useEffect(() => {
    getUserTask();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = allTask.filter((task) =>
      task.title.toLowerCase().includes(query)
    );
    setFilteredTasks(filtered);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="add-task">
          <h1>Your Tasks</h1>
          <input
            type="search"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={handleSearch}
            className="form-control mb-3"
            style={{ maxWidth: "400px" }}
          />
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            Create Task <i className="fa fa-plus"></i>
          </button>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <Card allTask={filteredTasks} getUserTask={getUserTask} />
        )}

        <PopModal
          getUserTask={getUserTask}
          showModal={showModal}
          setShowModal={setShowModal}
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
        />
      </div>
    </>
  );
};

export default HomePage;

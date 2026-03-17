import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { useEffect, useState } from "react";
import { addData, deleteData, editData, getData, searchUser } from "./reducers/todo";
import { Input, Modal } from "antd";

function App() {
  let { data } = useSelector((store) => store.todo);
  let dispatch = useDispatch();

  let [name, setName] = useState("");
  let [age, setAge] = useState("");
  let [email, setEmail] = useState("");
  let [nameE, setNameE] = useState("");
  let [ageE, setAgeE] = useState("");
  let [emailE, setEmailE] = useState("");
  let [idx, setIdx] = useState(null);

  let [search, setSearch] = useState("")

  useEffect(() => {
    dispatch(getData());
  }, []);

  function addUser() {
    dispatch(addData({ name, age, email, status: true, id: Date.now() }));
    setName("");
    setAge("");
    setEmail("");
  }

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  function openEdit(e) {
    setNameE(e.name);
    setAgeE(e.age);
    setEmailE(e.email);
    setIdx(e.id);
    setIsModalOpen(true);
  }

  function editUser() {
    dispatch(
      editData({
        id: idx,
        name: nameE,
        age: ageE,
        email: emailE,
      }),
    );
    handleCancel();
  }

  return (
    <>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", margin: "5px", border: "1px solid #ccc" }}
      />
      <input
        type="text"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{ padding: "10px", margin: "5px", border: "1px solid #ccc" }}
      />
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "10px", margin: "5px", border: "1px solid #ccc" }}
      />
      <button
        onClick={() => addUser()}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Save
      </button>


      <div>
      <input type="text" placeholder="search..." style={{padding: "10px", marginLeft: "5px"}} onChange={(e) => dispatch(searchUser(e.target.value))} />
        {data.map((e) => {
          return (
            <div
              key={e.id}
              style={{
                padding: "10px",
                marginBottom: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
              }}
            >
              <h1>{e.name}</h1>
              <p>{e.age}</p>
              <p>{e.email}</p>
              <p>{e.status ? "Active" : "Inactive"}</p>
              <button
                onClick={() => dispatch(deleteData(e.id))}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "red",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                Delete
              </button>
              <button
                onClick={() => openEdit(e)}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "#ff8c00",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
            </div>
          );
        })}
      </div>

      <Modal
        title="Edit Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <Input value={nameE} onChange={(e) => setNameE(e.target.value)} />
        <Input value={ageE} onChange={(e) => setAgeE(e.target.value)} />
        <Input value={emailE} onChange={(e) => setEmailE(e.target.value)} />
        <button onClick={editUser}>Save</button>
      </Modal>
    </>
  );
}

export default App;

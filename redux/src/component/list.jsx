import React, { useState } from "react";
import { addItem, deleteItem, updateItem } from "../action/action";
import { useDispatch, useSelector } from "react-redux";

const List = () => {
  const [name, setName] = useState("");
  const [editId, setSetId] = useState("");
  const dispatch = useDispatch();
  const items = useSelector((state) => state.itemData.items);
  const handleAdd = () => {
    debugger;
    if (name.trim() === "") return;
    const item = {
      id: Date.now(),
      name: name,
    };
    dispatch(addItem(item));
    setName("");
  };

  const handleUpdate = () => {
    if (name.trim() === "") return;
    dispatch(updateItem(editId, name));
    setSetId(null);
    setName("");
  };
  const handleEdit = (value) => {
    setSetId(value.id);
    setName(value.name);
  };
  console.log(items, "itms");
  return (
    <div>
      <input
        type="text"
        placeholder="Plesae enter the name"
        value={name}
        name="name"
        onChange={(e) => setName(e.target.value)}
      />
      {editId ? (
        <button onClick={handleUpdate}>Update</button>
      ) : (
        <button onClick={handleAdd}>Add</button>
      )}
      <ul>
        {items.map((item, i) => {
         return(
          <>
          <li key={i}>{item.name}</li>
          <button onClick={() => handleEdit(item)}>Edit</button>
          <button onClick={() => dispatch(deleteItem(item.id))}>
            Delete
          </button>
        </>
         )
        })}
      </ul>
    </div>
  );
};

export default List;

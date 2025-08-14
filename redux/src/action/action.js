import { ADD_ITEM, DELETE_ITEM, EDIT_ITEM } from "../constant/constant";

export const addItem = (item) => {
    console.log(item)
  return {
    type: ADD_ITEM,
    payload: item,
  };
};
export const updateItem = (id, updatedName) => {
  return {
    type: EDIT_ITEM,
    payload: { id, updatedName },
  };
};
export const deleteItem = (id) => {
    return {
      type: DELETE_ITEM,
      payload: { id },
    };
  };
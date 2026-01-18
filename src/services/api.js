import axios from "axios";

export const postWorkintech = async (data) => {
  const response = await axios.post(
    "https://reqres.in/api/workintech",
    data
  );
  return response.data;
};
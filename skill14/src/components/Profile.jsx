import { useEffect, useState } from "react";
import { getUserProfile } from "../services/api";
import { getUser } from "../utils/auth";

function Profile() {
  const [data, setData] = useState({});

  useEffect(() => {
    const user = getUser();
    if (user) {
      getUserProfile(user.username)
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Profile</h2>
      <p>Username: {data.username}</p>
      <p>Email: {data.email}</p>
    </div>
  );
}

export default Profile;
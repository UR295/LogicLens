import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:8080/api/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        console.log(response.data);
        setUser(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  if (!user) {
    return (
      <div
        className="
        min-h-screen
        bg-slate-950
        text-white
        flex
        justify-center
        items-center
      "
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      className="
      min-h-screen
      bg-slate-950
      text-white
      flex
      justify-center
      items-center
      p-6
    "
    >
      <div
        className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-10
        w-full
        max-w-md
        shadow-2xl
      "
      >
        <div
          className="
          flex
          justify-center
          mb-6
        "
        >
          <div
            className="
            w-24
            h-24
            rounded-full
            bg-cyan-500
            text-slate-950
            flex
            justify-center
            items-center
            text-4xl
            font-bold
          "
          >
            {user.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <h1
          className="
          text-3xl
          font-bold
          text-center
          mb-8
        "
        >
          Profile
        </h1>

        <div className="space-y-5">
          <div>
            <p className="text-slate-400">Name</p>

            <h2 className="text-xl">{user.name}</h2>
          </div>

          <div>
            <p className="text-slate-400">Email</p>

            <h2 className="text-xl">{user.email}</h2>
          </div>

          <div>
            <p className="text-slate-400">Joined</p>

            <h2 className="text-xl">{user.joinedDate}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  httpGetAllUsers,
  httpUpdateUserRoleById,
  httpCreateUser,
  httpDeleteUserById,
} from "../../api/requests";
import {
  BiEdit,
  BiTrash,
  BiRefresh,
  BiSortAlt2,
  BiClipboard,
  BiXCircle,
  BiUserPlus,
} from "react-icons/bi";
import { handleCopy } from "../../utils/clipboard";
function User({ name, email, role, id, photo, handleAction }) {
  const [editorIsVisible, setEditorIsVisble] = useState(false);
  const handleEditorVisibilty = () => {
    setEditorIsVisble(false);
  };
  const ICON_SIZE = 30;
  return (
    <div className=" w-full h-10 mb-1 border-b border-lavender hover:bg-lavender/20 grid grid-cols-6">
      <div className="size-10 -1">
        <img
          className="size-8 rounded-full "
          src={photo ? photo : "/admin/user.svg"}
          alt={name}
        />
      </div>
      <div className="overflow-hidden">
        <h3 className="pb-1 ">{name}</h3>
      </div>
      <div>
        <h4 className=" pt-2">
          <span className="bg-lavender/15 rounded-md p-1">{role}</span>
        </h4>
      </div>
      <div className="relative">
        <h4>{email}</h4>
        <BiClipboard
          onClick={handleCopy(email)}
          size={25}
          className="absolute  top-1 -left-10 text-accent cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80"
          role="button"
          title="Copy Email"
        />
      </div>
      <div className="relative flex justify-end items-center">
        {editorIsVisible && (
          <Edition
            role={role}
            handleEditorVisibilty={handleEditorVisibilty}
            userId={id}
          />
        )}
        <BiEdit
          role="button"
          onClick={() => setEditorIsVisble(!editorIsVisible)}
          className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80"
          size={ICON_SIZE}
        />
        <BiTrash
          role="button"
          onClick={() => handleAction(id, "delete")}
          className="text-red-600 ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80"
          size={ICON_SIZE}
        />
      </div>
    </div>
  );
}
function Edition({ userId, handleEditorVisibilty, role: userRole }) {
  const [edition, setEdition] = useState(userRole);
  const handleEdition = () => {};
  return (
    <div className="absolute h-26 w-40 left-0 top-0 z-10 overflow-hidden bg-primary shadow-2xl rounded-xl">
      <div className="flex justify-between items-center py-1 ps-1 ">
        <h4>Change user role</h4>
        <BiXCircle
          onClick={() => handleEditorVisibilty()}
          size={20}
          className="text-accent m-1 cursor-pointer"
        />
      </div>
      <div
        role="button"
        disabled={userRole === edition ? true : false}
        onClick={() => {
          setEdition("admin");
        }}
        className={`w-full cursor-pointer px-3 py-1 hover:bg-lavender/20 hover:text-charcoal-600 ${
          edition === "admin" ? "bg-accent text-primary " : ""
        } `}
      >
        Admin
      </div>
      <div
        role="button"
        disabled={userRole === edition ? true : false}
        onClick={() => {
          setEdition("user");
        }}
        className={`w-full cursor-pointer px-3 py-1 hover:bg-lavender/20 hover:text-charcoal-600 ${
          edition === "user" ? "bg-accent text-primary " : ""
        } `}
      >
        User
      </div>
    </div>
  );
}

function StateContainer({ imgSrc, state }) {
  return (
    <div className="w-full  h-full flex flex-col justify-center items-center">
      <img src={imgSrc} alt={state} className="size-20" />
      <p className="text-xl">{state}</p>
    </div>
  );
}
function UsersPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const { data } = await httpGetAllUsers();
      const allUsers = data.data.users;
      setUsers(allUsers);
      setError(null);
    } catch (error) {
      toast.error("Failed to fetch users");
      setError(error.message || error.response?.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    const remaingUsers = users.filter((user) => user._id !== userId);
    setUsers([...remaingUsers]);
  };

  const handleAction = (userId, action) => {
    if (action === "delete") return deleteUser(userId);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="h-screen w-full">
      {loading && (
        <StateContainer imgSrc="/states/loader.svg" state={"Loading"} />
      )}
      {!loading && error && (
        <StateContainer
          imgSrc="/states/error-500.svg"
          state={"Sorry!Something went wrong" + " \n" + error}
        />
      )}
      {!loading && !error && users.length === 0 && (
        <StateContainer
          imgSrc="/states/empty-state.svg"
          state={"Empty! no user was found"}
        />
      )}
      {users.length > 0 && (
        <>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl ">Users</h1>
            <div className="flex justify-end items-center">
              <BiUserPlus
                size={35}
                className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80 active:scale-95"
                role="button"
                title="Sort"
              />
              <BiSortAlt2
                size={35}
                className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80 active:scale-95"
                role="button"
                title="Sort"
              />
              <BiRefresh
                onClick={() => getUsers()}
                size={35}
                className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 active:scale-95 hover:bg-lavender/80"
                role="button"
                title="Resfresh"
              />
            </div>
          </div>
          <div className="grid grid-cols-6 px-4 py-3">
            <h2 className="text-xl font-semibold  ">Photo</h2>
            <h2 className="text-xl font-semibold  ">Name</h2>
            <h2 className="text-xl font-semibold  ">Role</h2>
            <h2 className="text-xl text-center font-semibold  ">Email</h2>
            <h2 className="text-xl text-end font-semibold  ">Actions</h2>
          </div>
          <div className="bg-primary p-2 w-full rounded-2xl  overflow-auto scrollbar-thin">
            {users.map((user) => (
              <User
                email={user.email}
                id={user._id}
                photo={user.photo}
                name={user.name}
                role={user.role}
                key={user._id}
                handleAction={handleAction}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default UsersPage;

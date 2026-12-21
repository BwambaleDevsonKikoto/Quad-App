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
  BiChevronLeft,
  BiChevronRight,
} from "react-icons/bi";
import { handleCopy } from "../../utils/clipboard";
import { paginate } from "../../utils/pagination";
import { sortData } from "../../utils/sorter";
import { Input, InputSubmit } from "../sharedUi/inputs";
function User({ name, email, role, id, photo, handleAction, handleToAdmin }) {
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
          onClick={() => handleCopy(email)}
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
            handleToAdmin={handleToAdmin}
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
function informToast(message) {
  toast.info(message, {
    hideProgressBar: true,
    position: "top-center",
    theme: "dark",
    className: "text-red-600",
  });
}
function Edition({
  userId,
  handleEditorVisibilty,
  role: userRole,
  handleToAdmin,
}) {
  const [edition, setEdition] = useState(userRole);
  const handleEdition = async () => {
    try {
      await httpUpdateUserRoleById({ userId });
      toast.success("New app admin was created.");
      handleToAdmin(userId);
    } catch (error) {
      toast.error("User Update to admin failed.");
      informToast(error.message || error?.response?.message);
    }
  };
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
        type="button"
        onClick={() => {
          handleEdition();
          setEdition("admin");
        }}
        className={`w-full cursor-pointer px-3 py-1 hover:bg-lavender/20 hover:text-charcoal-600 ${
          edition === "admin" ? "bg-accent text-primary " : ""
        } `}
      >
        Admin
      </div>
      <div
        type="button"
        onClick={() => {
          handleEdition();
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

function Sorter({ handleSorterVisibilty, users, handleSorted }) {
  const sortForms = ["None", "A-Z", "Z-A", "New-Old", "Old-New"];
  const [sortForm, setSortForm] = useState(sortForms[0]);
  return (
    <div className="absolute  w-40 right-0 top-0 z-20 overflow-y-auto bg-primary shadow-2xl rounded-xl">
      <div className="flex justify-between items-center py-1 ps-1 ">
        <h4 className="text-xl font-semibold px-2">Sort users</h4>
        <BiXCircle
          onClick={() => handleSorterVisibilty()}
          size={20}
          className="text-accent m-1 cursor-pointer"
        />
      </div>
      {sortForms.map((form) => (
        <button
          key={form}
          type="button"
          onClick={() => {
            setSortForm(form);
            sortData({ form, data: users, handleSorted });
          }}
          className={`w-full cursor-pointer px-3 py-1  ${
            sortForm === form
              ? "bg-accent text-primary "
              : "hover:bg-lavender/20 hover:text-charcoal-600"
          } `}
        >
          {form}
        </button>
      ))}
    </div>
  );
}

function UserCreator({ handleVisibilty, users, handleSorted }) {
  const [errorMessage, seterrorMessage] = useState("");
  const handleUserCreation = async (e) => {
    e.preventDefault();
    try {
      const name = e.target[0].value;
      const email = e.target[1].value;
      const password = e.target[2].value;
      const passwordConfirm = e.target[3].value;
      await httpCreateUser({
        userName: name,
        email,
        password,
        passwordConfirm,
      });
      toast.success("New user was created.");
      seterrorMessage("");
    } catch (error) {
      toast.error("User creation failed.");
      seterrorMessage(error.response.data.message);
      informToast(error?.message);
    }
  };
  return (
    <>
      <div className="fixed z-20 top-0 right-0 bottom-0 left-0 bg-charcoal-600/10 blur-2xl"></div>

      <div className="absolute  w-80 md:w-96 px-4 py-2 right-0 top-0 z-30  bg-primary shadow-2xl rounded-xl">
        <div className="flex justify-between items-center py-1 ps-1 ">
          <h4 className="text-xl font-semibold px-2">Create user</h4>
          <BiXCircle
            onClick={() => handleVisibilty()}
            size={20}
            className="text-accent m-1 cursor-pointer"
          />
        </div>
        <div className="flex-1">
          <form onSubmit={handleUserCreation} className="w-full h-full">
            <Input labelText={"User name"} type={"text"} name={"userName"} />
            <Input labelText="User email" name={"email"} type={"email"} />
            <Input labelText={"Password"} name={"password"} type={"password"} />
            <Input
              labelText={"passwordConfirm"}
              type={"password"}
              name={"passwordConfirm"}
            />
            <InputSubmit errorMessage={errorMessage} value={"Create user"} />
          </form>
        </div>
      </div>
    </>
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
  const [isSortActive, setIsSortActive] = useState(false);
  const [isUserCreatorActive, setIsUserCreatorActive] = useState(false);
  // PAGINATION
  const [currentPage, setCurrentage] = useState(1);
  const usersPerPage = 10;
  const isRem = users.length % usersPerPage;
  const totalPages =
    isRem === 0
      ? Math.round(users.length / usersPerPage)
      : Math.round(users.length / usersPerPage) + 1;

  // Derived rendered users state
  const renderedUsers = paginate(currentPage, usersPerPage, users);

  const renderNextPage = () => {
    if (currentPage >= totalPages) {
      setCurrentage(totalPages);
    } else {
      setCurrentage((page) => page + 1);
    }
  };

  const renderPreviousPage = () => {
    if (currentPage <= 1) {
      setCurrentage(1);
    } else {
      setCurrentage((page) => page - 1);
    }
  };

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
    const originalUsers = users;
    const remaingUsers = users.filter((user) => user._id !== userId);
    setUsers([...remaingUsers]);
    try {
      await httpDeleteUserById({ userId });
      toast.success("User deleted successfully!");
    } catch (error) {
      setUsers([...originalUsers]);
      toast.error("User deletion failed");
      informToast(error.message || error?.response?.message);
    }
  };

  const handleAction = (userId, action) => {
    if (action === "delete") return deleteUser(userId);
  };

  const Pagination = () => (
    <div className="flex justify-center items-center">
      <span className="p-2 px-4 py-1">
        Page {currentPage} of {totalPages}
      </span>
      <BiChevronLeft
        onClick={renderPreviousPage}
        size={35}
        className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80 active:scale-95"
        role="button"
        title="Sort"
      />
      <BiChevronRight
        onClick={renderNextPage}
        size={35}
        className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80 active:scale-95"
        role="button"
        title="Sort"
      />
    </div>
  );
  const handleToAdmin = (userId) => {
    const user = users.find((user) => user._id === userId);
    const filteredUsers = users.filter((user) => user._id !== userId);
    user.role = "admin";
    setUsers([...filteredUsers, user]);
  };
  const handleSorted = (users) => {
    setUsers(users);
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
            <Pagination />
            <div className="relative flex justify-end items-center">
              {isUserCreatorActive && (
                <UserCreator
                  handleVisibilty={() => setIsUserCreatorActive(false)}
                />
              )}
              <BiUserPlus
                onClick={() => setIsUserCreatorActive(true)}
                size={35}
                className="text-accent ms-3 cursor-pointer p-1 rounded-xl bg-lavender/40 hover:bg-lavender/80 active:scale-95"
                role="button"
                title="Create user"
              />
              {isSortActive && (
                <Sorter
                  handleSorted={handleSorted}
                  users={users}
                  handleSorterVisibilty={() => setIsSortActive(false)}
                />
              )}
              <BiSortAlt2
                onClick={() => setIsSortActive(true)}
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
          <div className="overflow-x-auto scrollbar-thumb-accent grid grid-cols-6 px-4 py-3">
            <h2 className="text-xl font-semibold  ">Photo</h2>
            <h2 className="text-xl font-semibold  ">Name</h2>
            <h2 className="text-xl font-semibold  ">Role</h2>
            <h2 className="text-xl text-center font-semibold  ">Email</h2>
            <h2 className="text-xl text-end font-semibold  ">Actions</h2>
          </div>
          <div className="bg-primary p-2 w-full rounded-2xl  overflow-auto scrollbar-thin">
            {renderedUsers.map((user) => (
              <User
                email={user.email}
                id={user._id}
                photo={user.photo}
                name={user.name}
                role={user.role}
                key={user._id}
                handleAction={handleAction}
                handleToAdmin={handleToAdmin}
              />
            ))}
          </div>
          <div className=" flex justify-end items-center">
            <Pagination />
          </div>
        </>
      )}
    </div>
  );
}

export default UsersPage;

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Profile() {
  const { id } = useParams();
  return (
    <div>
      <h1>Profile Page - ID: {id}</h1>
      <nav>
        <Link to={`/profile/${id}/info`}>
          <button>Info</button>
        </Link>{" "}
        <Link to={`/profile/${id}/Settings`}>
          <button>Settings</button>
        </Link>
      </nav>
    </div>
  );
}

function Info() {
  const { id } = useParams();
  return <h2>Info for Profile {id}</h2>;
}

function Settings() {
  const { id } = useParams();
  return <h2>Settings for Profile {id}</h2>;
}

function Login() {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/profile/1");
  };
  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Go to Profile</button>
    </div>
  );
}

function Page404() {
  return <h1>404 - Page not found</h1>;
}

function Navbar() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/profile">Profile (404 will appear)</Link> |{" "}
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/profile/:id/info" element={<Profile />} />
        <Route path="/profile/:id/settings" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Navbar;

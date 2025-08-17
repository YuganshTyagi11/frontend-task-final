import Navbar from "./components/Navbar.jsx";
import Signup from "./pages/Signup.jsx";
import UserCard from "./components/UserCard.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <section id="signup" className="my-8">
          <Signup />
        </section>

        <section id="users" className="my-8">
          <h2 className="text-2xl font-bold mb-3">User Cards</h2>
          <div className="flex flex-wrap gap-4">
            <UserCard name="John Doe" email="john@example.com" />
            <UserCard name="Jane Smith" email="jane@example.com" />
          </div>
        </section>
      </div>
    </div>
  );
}

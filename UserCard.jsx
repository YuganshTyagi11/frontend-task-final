export default function UserCard({ name, email }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-72 border">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-gray-600">{email}</p>
    </div>
  );
}

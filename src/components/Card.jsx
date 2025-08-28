export default function Card({ children }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-200 via-yellow-100 to-pink-200 space-y-6 p-6 font-mono">
      {children}
    </div>
  );
}

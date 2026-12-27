import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Players() {
  const [players, setPlayers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/players`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setPlayers(data))
      .catch(() => setError("Serverga ulanib bo'lmadi"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-10 text-white">
      <h2 className="mb-6 text-3xl font-bold">O'yinchilar</h2>

      {loading && <p className="text-gray-400">Yuklanmoqda...</p>}
      {error && <p className="text-red-400">{error}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        {players.map((player) => (
          <div
            key={player.id}
            className="rounded-xl border border-slate-600 bg-[#111a2e] p-6"
          >
            <p className="text-4xl font-bold text-[#d9b252]">{player.number}</p>
            <p className="mt-2 text-lg">{player.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Players;

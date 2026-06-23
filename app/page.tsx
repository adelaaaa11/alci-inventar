"use client";

import { useEffect, useState } from "react";

import { supabase } from "../lib/supabase";



export default function Home() {
  const [produktet, setProduktet] = useState<any[]>([]);
  useEffect(() => {
  const teRuajtura = localStorage.getItem("inventari");

  if (teRuajtura) {
    setProduktet(JSON.parse(teRuajtura));
  } else {
    setProduktet([
      {
        id: 1,
        emri: "Allçi",
        kategori: "Materiale",
        stok: 25,
        njesia: "kg",
      },
      {
        id: 2,
        emri: "Bojë e Zezë",
        kategori: "Bojra",
        stok: 120,
        njesia: "ml",
      },
      {
        id: 3,
        emri: "Kuti 15x15",
        kategori: "Kuti",
        stok: 50,
        njesia: "copë",
      },
    ]);
  }
}, []);

useEffect(() => {
  if (produktet.length > 0) {
    localStorage.setItem(
      "inventari",
      JSON.stringify(produktet)
    );
  }
}, [produktet]);
const [emriRi, setEmriRi] = useState("");
const [kategoriaRe, setKategoriaRe] = useState("Allçi");
const [stokuRi, setStokuRi] = useState("");

const [fotoRe, setFotoRe] = useState("");
const [kerkimi, setKerkimi] = useState("");
const [filtri, setFiltri] = useState("Të gjitha");


useEffect(() => {
  const ngarkoProduktet = async () => {
    const { data, error } = await supabase
      .from("produktet")
      .select("*")
      .order("id");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (!error && data) {
      setProduktet(data);
    }
  };

  ngarkoProduktet();
}, []);

const shtoProdukt = async () => {
  if (!emriRi.trim()) return;

  const produktIRi = {
    emri: emriRi,
    kategori: kategoriaRe,
    stok: Number(stokuRi) || 0,
    foto: fotoRe,
    njesia:
      kategoriaRe === "Bojra"
        ? "ml"
        : kategoriaRe === "Allçi"
        ? "kg"
        : "copë",
  };

  const { data, error } = await supabase
    .from("produktet")
    .insert([produktIRi])
    .select();

  if (!error && data) {
    setProduktet([...produktet, data[0]]);
  }

  setEmriRi("");
  setStokuRi("");
  setFotoRe("");
};

const ndryshoStokun = async (
  id: number,
  vlera: number
) => {
  const produkti = produktet.find(
    (p) => p.id === id
  );

  if (!produkti) return;

  const stokuRi = Math.max(
    0,
    Number(produkti.stok) + vlera
  );

  const { error } = await supabase
    .from("produktet")
    .update({ stok: stokuRi })
    .eq("id", id);

  if (!error) {
    setProduktet(
      produktet.map((p) =>
        p.id === id
          ? { ...p, stok: stokuRi }
          : p
      )
    );
  }
};


const fshiProdukt = async (id: number) => {
  if (!confirm("A je i sigurt?")) return;

  const { error } = await supabase
    .from("produktet")
    .delete()
    .eq("id", id);

  if (!error) {
    setProduktet(
      produktet.filter((p) => p.id !== id)
    );
  }
};

const ndryshoEmrin = async (id: number) => {
  const emriRi = prompt("Shkruaj emrin e ri");

  if (!emriRi) return;

  const { error } = await supabase
    .from("produktet")
    .update({ emri: emriRi })
    .eq("id", id);

  if (!error) {
    setProduktet(
      produktet.map((p) =>
        p.id === id
          ? { ...p, emri: emriRi }
          : p
      )
    );
  }
};

const ndryshoFoton = async (
  id: number,
  foto: string
) => {
  const { error } = await supabase
    .from("produktet")
    .update({ foto })
    .eq("id", id);

  if (!error) {
    setProduktet(
      produktet.map((p) =>
        p.id === id
          ? { ...p, foto }
          : p
      )
    );
  }
};

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold mb-6">
        Inventari i Booklandias
      </h1>
      <input
  type="text"
  placeholder="🔍 Kërko produkt..."
  value={kerkimi}
  onChange={(e) => setKerkimi(e.target.value)}
  className="border p-3 rounded w-full mb-6"
/>
<div className="flex flex-wrap gap-2 mb-6">
  {[
    "Të gjitha",
    "Allçi",
    "Bojra",
    "Kuti",
    "Qese",
    "Stickera",
    "Figurina",
  ].map((kat) => (
    <button
      key={kat}
      onClick={() => setFiltri(kat)}
      className={`px-3 py-2 rounded ${
        filtri === kat
          ? "bg-blue-600 text-white"
          : "bg-gray-200"
      }`}
    >
      {kat}
    </button>
  ))}
</div>


      <div className="bg-white rounded-xl shadow p-4 mb-6">
  <h2 className="text-xl font-bold mb-4">
    Shto Produkt
  </h2>

  <input
    type="text"
    placeholder="Emri i produktit"
    value={emriRi}
    onChange={(e) => setEmriRi(e.target.value)}
    className="border p-2 rounded w-full mb-3"
  />

  <select
    value={kategoriaRe}
    onChange={(e) => setKategoriaRe(e.target.value)}
    className="border p-2 rounded w-full mb-3"
  >
    <option>Allçi</option>
    <option>Bojra</option>
    <option>Kuti</option>
    <option>Qese</option>
    <option>Stickera</option>
    <option>Figurina</option>
    <option>Të tjera</option>
  </select>

  <input
    type="number"
    placeholder="Stoku fillestar"
    value={stokuRi}
    onChange={(e) => setStokuRi(e.target.value)}
    className="border p-2 rounded w-full mb-3"
  />

  <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setFotoRe(reader.result as string);
    };

    reader.readAsDataURL(file);
  }}
  className="border p-2 rounded w-full mb-3"
/>

  <button
    onClick={shtoProdukt}
    className="bg-blue-600 text-white px-4 py-2 rounded"
  >
    Shto Produkt
  </button>
</div>

      <div className="grid gap-4">
        {produktet
  .filter((produkt) =>
    produkt.emri
      .toLowerCase()
      .includes(kerkimi.toLowerCase())
  )
  .filter(
    (produkt) =>
      filtri === "Të gjitha" ||
      produkt.kategori === filtri
  )
  .map((produkt) => (
          <div
            key={produkt.id}
            className="bg-white rounded-xl shadow p-4"
          >
            <h2 className="text-xl font-bold">
              {produkt.emri}
              {produkt.foto && (
  <img
    src={produkt.foto}
    alt={produkt.emri}
    className="w-full h-48 object-cover rounded-lg mb-3"
  />
)}
            </h2>

            <p className="text-gray-500">
              {produkt.kategori}
            </p>

            <p className="mt-2 text-lg">
              Stoku: {produkt.stok} {produkt.njesia}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  ndryshoStokun(
                    produkt.id,
                    produkt.njesia === "ml"
                      ? -3
                      : -1
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                ➖
              </button>

              <button
                onClick={() =>
                  ndryshoStokun(
                    produkt.id,
                    produkt.njesia === "ml"
                      ? 10
                      : 1
                  )
                }
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                ➕
              </button>
            </div>

            <button
  onClick={() => fshiProdukt(produkt.id)}
  className="bg-red-700 text-white px-4 py-2 rounded mt-3"
>
  🗑️ Fshi Produkt
</button>

<button
  onClick={() => ndryshoEmrin(produkt.id)}
  className="bg-yellow-500 text-white px-4 py-2 rounded mt-3 ml-2"
>
  ✏️ Ndrysho Emrin
</button>

<input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      ndryshoFoton(
        produkt.id,
        reader.result as string
      );
    };

    reader.readAsDataURL(file);
  }}
  className="mt-3"
/>

            <button
  onClick={() => {
    const vlere = prompt(
      `Shkruaj vlerën për ${produkt.emri}\nPërdor numër pozitiv ose negativ`
    );

    if (!vlere) return;

    const numer = Number(vlere);

    if (!isNaN(numer)) {
      ndryshoStokun(produkt.id, numer);
    }
  }}
  className="bg-blue-500 text-white px-4 py-2 rounded mt-3"
>
  Ndrysho Stok
</button>
          </div>
        ))}
      </div>
    </main>
  );
}
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useEffect, useState } from "react";

// https://api.coinlore.net/api/global/

export default function Home() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    fetch("https://api.coinlore.net/api/tickers/?start=0&limit=100")
      .then((res) => res.json())
      .then((data) => setCoins(data.data));
  }, []);

  if (coins.length === 0) return <p>Loading...</p>

  return (
    <div className="w-screen p-12 bg-purple-50">
      <div className="grid grid-cols-3 gap-6">
        {coins.map((coin) => (
          <div className="rounded-xl min-h-24 flex items-center bg-white shadow-[0_4px_20px_rgba(168,85,247,0.12)]">
            <div className="h-full w-12 bg-gray-50 rounded-l-xl flex items-center justify-center">
              <p className="text-gray-400 text-lg font-semibold">#{coin.rank}</p>
            </div>
            <div className="h-full w-36 pr-4 flex items-center ml-4">
              <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center text-[9px]"><p className="text-white font-semibold">{coin.symbol}</p></div>
              <p className="capitalize ml-2 max-w-28">{coin.name}</p>
            </div>
            <div className="h-full w-40 flex flex-col">
              <p>$ {coin.price_usd}</p>
              <p>₿ {coin.price_btc}</p>
              <p className={`${(coin.percent_change_24h >= 0) ? "text-green-500" : "text-red-500"}`}>{coin.percent_change_24h}%</p>
            </div>
          </div>
        ))}
      </div>
    </div >
  );
}

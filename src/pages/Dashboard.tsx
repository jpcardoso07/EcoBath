import { useEffect, useState } from "react";
import GaugeCard from "../components/GaugeCard";
import InfoCard from "../components/InfoCard";
import { getLatestData } from "../services/thingspeak";

export default function Dashboard() {
  const [data, setData] = useState({
    flowRate: 0,
    temperature: 0,
    showerTime: 0,
    waterConsumed: 0,
  });

  useEffect(() => {
    async function loadData() {
      const result = await getLatestData();
      setData(result);
    }

    loadData();

    const interval = setInterval(loadData, 15000);
    return () => clearInterval(interval);
  }, []);

  const power = data.flowRate * data.temperature * 70;
  const energy = (power * data.showerTime) / 1000;
  const cost = energy * 0.95;

  return (
    <div className="min-h-screen bg-[#eef2ff] flex justify-center">
      <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden flex flex-col justify-between">
        <div className="bg-linear-to-b from-blue-700 to-blue-900 text-white flex flex-col items-center justify-center min-h-[50%] gap-2">
          <h1 className="text-2xl font-bold">EcoBath</h1>
          <p className="text-sm opacity-80 pb-2">Monitoramento inteligente</p>

          <GaugeCard
            value={`${data.waterConsumed ? data.waterConsumed.toFixed(1) : "0"} L`}
          />
        </div>

        <div className="flex flex-col w-full p-6">
          <p className="text-2xl text-gray-700 font-semibold mb-6">
            Informações do sistema
          </p>

          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              title="Água"
              value={`${data.waterConsumed ? data.waterConsumed.toFixed(1) : "0"} L`}
              subtitle="Consumidos"
              color="bg-cyan-400"
            />

            <InfoCard
              title="Temperatura"
              value={`${data.temperature ? data.temperature.toFixed(1) : "0"}°C`}
              subtitle="Água"
              color="bg-orange-400"
            />

            <InfoCard
              title="Tempo"
              value={`${data.showerTime ? data.showerTime.toFixed(0) : "0"} min`}
              subtitle="Banho"
              color="bg-pink-400"
            />

            <InfoCard
              title="Custo"
              value={`R$ ${cost ? String(cost.toFixed(2).replace(".", ",")) : "0,00"}`}
              subtitle="Estimado"
              color="bg-green-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

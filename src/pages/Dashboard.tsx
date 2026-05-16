import GaugeCard from "../components/GaugeCard";
import InfoCard from "../components/InfoCard";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#eef2ff] flex justify-center">
      <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden flex flex-col justify-between">
        <div className="bg-linear-to-b from-blue-700 to-blue-900 text-white flex flex-col items-center justify-center min-h-[50%] gap-2">
          <h1 className="text-2xl font-bold">EcoBath</h1>
          <p className="text-sm opacity-80 pb-2">Monitoramento inteligente</p>

          <GaugeCard />
        </div>

        <div className="flex flex-col w-full p-6">
          <p className="text-2xl text-gray-700 font-semibold mb-6">
            Informações do sistema
          </p>

          <div className="grid grid-cols-2 gap-4">
            <InfoCard
              title="Água"
              value="45 L"
              subtitle="Consumidos"
              color="bg-cyan-400"
            />

            <InfoCard
              title="Temperatura"
              value="38°C"
              subtitle="Água"
              color="bg-orange-400"
            />

            <InfoCard
              title="Tempo"
              value="12 min"
              subtitle="Banho"
              color="bg-pink-400"
            />

            <InfoCard
              title="Custo"
              value="R$ 3,24"
              subtitle="Estimado"
              color="bg-green-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

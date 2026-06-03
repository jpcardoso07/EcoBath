export default function GaugeCard({ value }: { value: string }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-56 h-56">
        <div className="absolute inset-0 rounded-full border-18 border-blue-950" />
        <div className="absolute inset-0 rounded-full border-18 border-cyan-400 border-t-transparent border-r-transparent rotate-45" />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-sm opacity-70">Água consumida</p>

          <h1 className="text-5xl font-bold mt-2">{value}</h1>
        </div>
      </div>

      <div className="mt-4 bg-blue-950 px-4 py-2 rounded-full">
        <p className="text-sm text-green-300">Consumo abaixo da média</p>
      </div>
    </div>
  );
}

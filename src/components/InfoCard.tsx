type Props = {
  title: string;
  value: string;
  subtitle: string;
  color: string;
};

export default function InfoCard({ title, value, subtitle, color }: Props) {
  return (
    <div className={`${color} rounded-3xl p-4 text-white shadow-lg`}>
      <h2 className="text-sm opacity-80">{title}</h2>

      <div className="mt-4">
        <h1 className="text-2xl font-bold">{value}</h1>
        <p className="text-sm opacity-80">{subtitle}</p>
      </div>
    </div>
  );
}

export interface ShowerData {
  flowRate: number;
  temperature: number;
  showerTime: number;
  waterConsumed: number;
}

export async function getLatestData(): Promise<ShowerData> {
  const response = await fetch(
    `https://api.thingspeak.com/channels/3381988/feeds.json?api_key=GXK9ABDNGDQJG9VI&results=1`
  );

  const data = await response.json();

  const latest = data.feeds[0];

  return {
    flowRate: Number(latest.field1),
    temperature: Number(latest.field2),
    showerTime: Number(latest.field3),
    waterConsumed: Number(latest.field4),
  };
}

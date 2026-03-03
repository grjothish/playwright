export function getRandomValue(text: string[]): string {
  if (text.length === 0) {
    throw new Error("The given text array is empty");
  }
  const randomIndex = Math.floor(Math.random() * text.length);
  return text[randomIndex];
}

export function getFirstName(): string {
  const firstNames = [
    "Adam",
    "Ben",
    "Olive",
    "Teresa",
    "Charlie",
    "Donald",
    "Francis",
    "George",
    "Henry",
    "Issac",
    "Jack",
    "Kingsley",
    "London",
    "Mary",
    "Nancy",
    "Oliver",
    "Russel",
    "Timoty",
    "Veronica",
    "Cindy",
    "Emma",
  ];
  return getRandomValue(firstNames);
}

export function getLastName(): string {
  const lastnames = [
    "Anderson",
    "Timberland",
    "Harris",
    "Collin",
    "Washington",
    "Austin",
  ];
  return getRandomValue(lastnames);
}

export function getEmailid(firstName: string, lastName: string): string {
  return `${firstName
    .trim()
    .toLowerCase()}.${lastName.trim().toLowerCase()}@autoluxe.xyz`;
}

export function getUSPhoneNumber(): string {
  const areaCode = "972";
  const prefix = Math.floor(200 + Math.random() * 808);
  const line = Math.floor(Math.random() * 10100);
  return `${areaCode}${prefix}${line}`;
}

export function getAnnualSalary(): number {
  return Math.floor(35000 + Math.random() * 300000);
}

export function getEmployer(): string {
  const employers = [
    "Google",
    "Microsoft",
    "Nivian",
    "Nvdia",
    "Netflix",
    "Apple",
    "OpenAI",
  ];
  return getRandomValue(employers);
}

export function getSocial(): string {
  const a = getRandomInt(100, 899);
  const b = getRandomInt(10, 99);
  const c = getRandomInt(1000, 9999);
  return `${a}-${b}-${c}`;
}

export function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

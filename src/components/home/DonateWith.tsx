import MasterCard from "@/assets/mastercard.svg";
import Visa from "@/assets/visa.svg";

export default function DonateWith() {
  const items: any[] = [
    {
      name: "EVC Plus",
      type: "badge",
      bg: "bg-[#0EA5E9]",
      fg: "text-white",
      text: "EVC",
    },
    {
      name: "ZAAD",
      type: "badge",
      bg: "bg-[#22C55E]",
      fg: "text-white",
      text: "ZAAD",
    },
    {
      name: "SAHAL",
      type: "badge",
      bg: "bg-[#3B82F6]",
      fg: "text-white",
      text: "SAHAL",
    },
    {
      name: "eDahab",
      type: "badge",
      bg: "bg-[#16A34A]",
      fg: "text-white",
      text: "eDahab",
    },
    { name: "Mastercard", type: "img", logo: MasterCard },
    { name: "VISA", type: "img", logo: Visa },
  ];

  const logoSrc = (x: any) => (typeof x === "string" ? x : x?.src);

  return (
    <section className="text-center">
      <h2 className="text-2xl font-semibold">Donate now with</h2>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex h-14 min-w-[120px] items-center justify-center rounded-2xl border border-border bg-surface px-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            title={item.name}
          >
            {item.type === "img" ? (
              <img
                src={logoSrc(item.logo)}
                alt={item.name}
                className="h-6 w-auto object-contain"
                loading="lazy"
                draggable={false}
              />
            ) : (
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${item.bg} shadow-sm`}
                aria-label={item.name}
              >
                <span className={`text-[11px] font-semibold ${item.fg}`}>
                  {item.text}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

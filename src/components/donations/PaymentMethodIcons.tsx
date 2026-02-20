import waafiPay from "@/assets/waafipay.png";

export function IconWaafiPay() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-border">
        <img
          src={waafiPay.src}
          alt="Waafi Pay"
          className="h-full w-full object-contain p-1"
        />
      </div>

      <div className="leading-tight">
        <div className="font-semibold">Waafi Pay</div>
        <div className="text-xs text-fg-muted">EVC Plus • Zaad • Sahal</div>
      </div>
    </div>
  );
}

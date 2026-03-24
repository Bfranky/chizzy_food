const items = [
  "🍗 Grilled Chicken","🍚 Jollof Rice","🥘 Nkwobi","🍳 Breakfast Tray",
  "🫕 Edna's Porridge","🍖 Suya","🥗 Egusi Soup","🍲 African Stew",
  "⭐ 4.9 Rated","🚀 Fast Delivery","💚 Women-Owned","🔥 Fresh Daily",
];

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-gradient-to-r from-[#D94F1E] via-[#F07030] to-[#E8A020] py-3.5 overflow-hidden select-none">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="text-white text-[13px] font-semibold px-7 shrink-0">
            {item}
            <span className="mx-5 opacity-40 text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

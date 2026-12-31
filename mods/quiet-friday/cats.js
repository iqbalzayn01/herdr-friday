export const names = ["Miko", "Sora", "Mochi", "Pip", "Yuki", "Nori", "Taro", "Kumo", "Miso", "Luma", "Piko", "Chai", "Rune", "Kiki", "Ash", "Milo", "Boba", "Tofu", "Kiwi", "Luna"];
import { div, image } from "gpui-kit";

export function allocate(previous, rows) {
  const slots = new Map();
  const used = new Set();
  for (const {address} of rows) {
    const slot = previous.get(address);
    if (slot !== undefined && !used.has(slot)) {
      slots.set(address,slot);
      used.add(slot);
    }
  }
  for (const {address} of rows) {
    if (slots.has(address)) continue;
    const slot = names.findIndex((_,i)=>!used.has(i));
    slots.set(address,slot);
    used.add(slot);
  }
  return slots;
}

export function cat(slot,status,tick) {
  const cycle = (tick+slot*3)%16;
  const badge = {blocked:4,error:4,done:5,unknown:6};
  let frame = badge[status] ?? 6;
  if (status==="working") frame = cycle%4<2 ? 2 : 7;
  if (status==="idle") frame = cycle===0 ? 1 : 0;
  if (status==="done" && cycle===0) frame=3;
  return div().relative().overflow_hidden().size(64).flex_none()
    .child(image("mods/quiet-friday/cats.png").absolute().w(512).h(1280)
      .left(-frame*64).top(-slot*64));
}

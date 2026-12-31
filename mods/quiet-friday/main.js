import { boardPart } from "./board.js";
import { frames } from "./atlas.js";
import { View, div, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { agents, terminals, theme, layout, window, props } from "herdr";
import { selectPose } from "./state.js";

const names = {idle:"Idle", running:"Running", reviewing:"Reviewing", reporting:"Reporting", delegating:"Delegating", planning:"Planning", waiting:"Waiting for input", blocked:"Blocked", done:"Done", unknown:"Unknown"};
export default class Friday extends View {
  // Maintain a single timeline across dropped frames and visibility changes.
  frame(pose, cx) {
    const now = Date.now();
    if (this.pose !== pose) {
      this.pose = pose;
      this.started = now;
    }
    const sequence = frames[pose];
    const elapsed = Math.max(0, now - this.started);
    const tick = Math.floor(elapsed / 80);
    const index = tick % sequence.length;
    const current = sequence[index];
    let advance = 1;
    while (advance < sequence.length && sequence[(index + advance) % sequence.length] === current) advance++;
    const next = this.started + (tick + advance) * 80;
    const visible = window()?.visible;
    if (this.pending && (!visible || this.deadline !== next)) {
      this.pending.cancel();
      this.pending = null;
    }
    if (visible && !this.pending) {
      this.deadline = next;
      this.pending = cx.timer.after(Math.max(8, next - now), ctx => {
        this.pending = null;
        if (window()?.visible) ctx.notify();
      });
    }
    return current;
  }

  init(options,cx) {
    if (props()?.part === "roster") cx.timer.every(250, tick => {
      if (this.moving && window()?.visible) tick.notify();
    });
    if (props()?.part === "toolbar") cx.timer.every(1000, tick => { if (window()?.visible && agents().some(a=>a.focused && a.status==="working")) tick.notify(); }); }
  render(cx) {

    const t = theme();
    const list = agents();
    const terms = terminals();
    if (props()?.part) return boardPart(props().part, list, terms, t, cx, this);
    const mapped = new Set(list.map(a => a.address));
    const extra = terms.filter(t => t.state === "live" && !mapped.has(t.address)
      && (t.status || t.report || t.program?.agent));
    const pose = selectPose(list.concat(extra), terms);
    const rail = (layout()?.children?.find(n => n.id === "sidebar")?.size?.px ?? 268) < 160;
    const frame = this.frame(pose, cx);
    const w = rail ? 36 : 90;
    const h = rail ? 40 : 100;
    const portrait = div().relative().overflow_hidden().w(w).h(h).flex_none()
      .child(image("mods/quiet-friday/friday.png").absolute().w(19*w).h(18*h)
        .left(-(frame % 19)*w).top(-Math.floor(frame / 19)*h));
    const row = h_flex().size_full().items_center();
    if (rail) return row.justify_center().child(portrait).tooltip("Friday · "+names[pose]);
    const accent = pose==="blocked" ? t.blocked : pose==="waiting" ? "#E5CFB9" : "#A6B89C";
    return row.child(portrait).child(v_flex().flex_1().min_w(0).gap(4)
      .child(div().text_color(t.foreground).font_medium().text_size(15).child("Friday"))
      .child(div().text_color(t.dim).text_size(11).child("Coordinator"))
      .child(h_flex().gap(6).items_center().child(div().size(6).rounded(3).bg(accent))
        .child(div().truncate().text_size(12).text_color(t.foreground).child(names[pose]))));
  }
}

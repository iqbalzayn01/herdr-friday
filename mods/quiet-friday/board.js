import { allocate, cat, names } from "./cats.js";
import { div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { panes, focused, run, shared, setShared, layout } from "herdr";

const modeKey = "quiet-friday.view";
const filterKey = "quiet-friday.running";
const label = (value, color, size = 12) =>
  div().min_w(0).truncate().text_size(size).text_color(color).child(String(value));

function button(id, title, action, t, selected = false) {
  return div().id("friday-"+id).px(8).py(5).rounded(5).cursor_pointer()
    .bg(selected ? t.selected : t.hover).hover(s => s.bg(t.selected))
    .on_click(action).child(label(title, t.foreground));
}

function workers(list, terms, focus) {
  const local = list.filter(a => a.space === focus?.space);
  const ids = new Set(local.map(a => a.address));
  const parent = new Map(terms.map(t => [t.address,t.parent]));
  const coordinator = local.find(a => /^(friday|coordinator)$/i.test(a.pane_name || ""))
    || local.find(a => a.focused && !ids.has(parent.get(a.address)))
    || local.find(a => !ids.has(parent.get(a.address)));
  return local.filter(a => a !== coordinator).slice(0,20);
}

export function boardPart(part, list, terms, t, cx, view) {
  const focus = focused();
  const pane = panes().find(p => p.pane === focus?.pane);
  const term = terms.find(a => a.address === focus?.terminal);
  const rows = workers(list, terms, focus);
  view.slots = allocate(view.slots || new Map(),rows);
  const running = rows.filter(a => a.status === "working");
  const blocked = rows.filter(a => a.status === "blocked");
  const mode = shared(modeKey) || "Summary";
  const filter = !!shared(filterKey);
  const row = () => h_flex().items_center().gap(6);
  const choose = value => {
    setShared(modeKey,value);
    run("layout.hide",{id:"panel"});
    run("layout.show",{id:"friday-board"});
  };
  const agent = a => row().id("worker-"+a.address).flex_none().p(7).rounded(6)
    .cursor_pointer().hover(s=>s.bg(t.hover))
    .on_click(()=>run("agent.focus",{terminal:a.address}))
    .child(cat(view.slots.get(a.address),a.status,Math.floor(Date.now()/250)))
    .child(v_flex().flex_1().min_w(0).gap(2)
      .child(label(a.pane_name || a.app || a.tab_name,t.foreground))
      .child(label(names[view.slots.get(a.address)]+" · "+a.address+" · "+a.status,t.muted,11)));
  if(part==="monitor") return row().px(10).child(button("filter","Monitor · "+running.length,()=>setShared(filterKey,!filter),t,filter))
    .child(label("Workers "+rows.length+"/20",t.dim));
  const body = v_flex().id("friday-"+part+"-scroll").size_full().overflow_y_scrollbar().mode("hover").p(10).gap(8);
  if(part==="roster"){
    const visible=filter?running:rows;
    view.moving = visible.length > 0;
    return visible.length?body.children(visible.map(agent)):body.child(label(filter?"No running workers":"No workers",t.dim));
  }
  const current = list.find(a=>a.address===focus?.terminal);
  const status = current?.status || pane?.status || "idle";
  const since = current?.since;
  const duration = since && status==="working" ? Math.max(0,Math.floor((Date.now()-since)/1000)) : null;
  const folder = focus?.cwd || pane?.cwd || "";
  if(part==="toolbar"){
    const time = duration===null ? "" : " · "+Math.floor(duration/60)+"m "+duration%60+"s";
    const bar=row().px(9).size_full().child(div().flex_1().min_w(0).truncate().text_size(12).text_color(t.muted)
      .child((pane?.app || "Terminal")+"  "+folder)).child(label(status+time,t.foreground));
    for(const name of ["Kanban","PR","Issue","Summary"])
      bar.child(button(name,name,()=>choose(name),t,mode===name));
    return bar.child(button("toggle","Board",()=>run("layout.toggle",{id:"friday-board"}),t));
  }
  const metadata=term?.labels || {};
  const field = name => String(metadata["friday."+name] || "Unavailable").slice(0,200);
  const project=folder.split("/").filter(Boolean).pop() || "Workspace";
  body.child(row().flex_none().child(div().flex_1().child(label("Board",t.foreground,18)))
    .child(button("refresh","↻ Refresh",()=>cx.notify(),t)));
  body.child(label(project,t.foreground,16)).child(label(pane?.branch || pane?.app || "Current session",t.muted))
    .child(label(running.length+" running · "+blocked.length+" need attention",t.muted));
  if(mode==="Kanban"){
    for(const [title,states] of [["Ready",["idle"]],["In progress",["working"]],["Blocked",["blocked"]],["Done",["done"]]]){
      const lane=rows.filter(a=>states.includes(a.status));
      body.child(label(title+" · "+lane.length,t.foreground,14)).children(lane.map(agent));
    }
    return body;
  }
  if(mode==="PR"||mode==="Issue"){
    const key=mode==="PR"?"prs":"issues";
    body.child(label(key==="prs"?"Pull requests":"Issues",t.foreground,15));
    for(const item of field(key).split("|")) body.child(label(item.trim(),t.muted));
    return body;
  }
  function card(title,value,view){
    const tile=v_flex().min_w(0).flex_1().rounded(8).bg(t.hover).p(12).gap(10)
      .child(label(title,t.foreground,13))
      .child(div().text_color(t.muted).text_size(12).child(value));
    if(view)tile.id("card-"+view).cursor_pointer().hover(s=>s.bg(t.selected)).on_click(()=>choose(view));
    return tile;
  }
  const count = key => metadata["friday."+key] ? field(key).split("|").filter(Boolean).length+" open" : "Unavailable";
  body.child(h_flex().gap(8).flex_none().child(card("Workers",rows.length+" / 20 · "+running.length+" running","Kanban")).child(card("Token cost today",field("cost"))));
  body.child(h_flex().gap(8).flex_none().child(card("Pull requests",count("prs"),"PR")).child(card("Issues",count("issues"),"Issue")));
  return body.child(h_flex().flex_none().child(card("ChatGPT token quota",field("quota"))));
}

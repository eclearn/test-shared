import { openBlock as c, createElementBlock as r, renderSlot as _ } from "vue";
const a = (t, o) => {
  const e = t.__vccOpts || t;
  for (const [n, s] of o)
    e[n] = s;
  return e;
}, l = { class: "my-lib-btn" }, u = {
  __name: "MyButton",
  setup(t) {
    return (o, e) => (c(), r("button", l, [
      _(o.$slots, "default", {}, void 0, !0)
    ]));
  }
}, f = /* @__PURE__ */ a(u, [["__scopeId", "data-v-f596ff1f"]]), d = {
  install: (t) => {
    t.component("MyButton", f);
  }
};
export {
  f as MyButton,
  d as default
};

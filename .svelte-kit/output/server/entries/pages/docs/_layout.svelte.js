import { D as DocsShell } from "../../../chunks/DocsShell.js";
function _layout($$renderer, $$props) {
  let { children } = $$props;
  DocsShell($$renderer, {
    children: ($$renderer2) => {
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
}
export {
  _layout as default
};

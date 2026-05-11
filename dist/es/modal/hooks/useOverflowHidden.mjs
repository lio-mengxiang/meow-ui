import { useRef as i, useEffect as s } from "react";
import { getAttach as m } from "../../portal/utils/getAttach.mjs";
import { setContainerStyle as c } from "../utils/setContainerStyle.mjs";
import { resetContainerStyle as f } from "../utils/resetContainerStyle.mjs";
function y(r, n) {
  const e = i(!1), t = i({});
  s(() => {
    const o = m(r);
    return n ? c({ needResetContainerStyle: e, originContainerStyle: t, container: o }) : f({ needResetContainerStyle: e, originContainerStyle: t, container: o }), () => {
      f({ needResetContainerStyle: e, originContainerStyle: t, container: o });
    };
  }, [r, n]);
}
export {
  y as useOverflowHidden
};

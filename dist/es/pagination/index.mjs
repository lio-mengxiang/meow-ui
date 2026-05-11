import { PaginationOption as i } from "./components/pagination-option.mjs";
import { PaginationPrevious as t } from "./components/pagination-step-pager/pagination-pre-page-turning.mjs";
import { PaginationNext as o } from "./components/pagination-step-pager/pagination-nex-page-turning.mjs";
import { PaginationStartEllipsis as n } from "./components/pagination-ellipsis/pagination-start-ellipsis.mjs";
import { PaginationEndEllipsis as r } from "./components/pagination-ellipsis/pagination-end-ellipsis.mjs";
import { PaginationItems as a } from "./components/pagination-item/pagination-items.mjs";
import { PaginationStartItem as m } from "./components/pagination-item/pagination-start-item.mjs";
import { PaginationEndItem as p } from "./components/pagination-item/pagination-end-item.mjs";
import { PaginationRoot as P } from "./components/pagination-root.mjs";
import { PaginationTotal as e } from "./components/pagination-total.mjs";
import { PaginationJumper as s } from "./components/pagination-jumper.mjs";
const N = {
  Jumper: s,
  Total: e,
  Root: P,
  EndItem: p,
  StartItem: m,
  Items: a,
  EndEllipsis: r,
  StartEllipsis: n,
  Next: o,
  Previous: t,
  Option: i
};
export {
  N as Pagination
};

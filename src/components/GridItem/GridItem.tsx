import type { ReactNode } from "react";
import style from "./GridItem.module.css";

interface GridItem {
  children: ReactNode;
}

export default function GridItem({ children }: GridItem) {
  return <li className={style.item}>{children}</li>;
}

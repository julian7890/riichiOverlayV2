"use client";

import Link from "next/link";
import classes from "./LinkButton.module.css";
import { useState } from "react";

export default function LinkButton(props: any) {
  const [hover, setHover] = useState(false);

  const mouseExitHandler = (event: any) => {
    const button = event.currentTarget;
    const buttonBar = button.getElementsByClassName(`${classes.backButtonBar}`);
    buttonBar[0].classList.add(`${classes.exitLeft}`);
    setTimeout(() => setHover(false), 100);
  };

  return (
    <Link
      href={"/"}
      className={`p-2 rounded-md duration-300 cursor-pointer ${classes.backButton}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={mouseExitHandler}
    >
      {props.text}
      <span
        className={`${classes.backButtonBar} ${hover ? classes.floatLeft : ""}`}
      ></span>
    </Link>
  );
}

import classes from "./SetAllButton.module.css";

export default function Button(props: any) {
    const createRipple = (event: any) => {
        event.preventDefault();
        const button = event.currentTarget;
        const circle = document.createElement("span");
        circle.classList.add(classes.ripple)
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
      
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - (button.offsetLeft + radius)}px`;
        circle.style.top = `${event.clientY - (button.offsetTop + radius)}px`;
        circle.classList.add("ripple");
      
        const ripple = button.getElementsByClassName("ripple")[0];
      
        if (ripple) {
          ripple.remove();
        }

        button.appendChild(circle);
        props.onClick(event);
      };

  return (
    <button
      className={classes.button}
      onClick={createRipple}
      value={props.value}
    >
      {props.value.toLocaleString()} all
    </button>
  );
}

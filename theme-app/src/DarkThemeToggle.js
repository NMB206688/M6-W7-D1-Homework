import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleDarkTheme } from "./redux/actions";

/**
 * A controlled checkbox bound to Redux state.
 * If `label` is provided, it is shown to the right of the checkbox.
 */
export default function DarkThemeToggle({ className, label = "Use Dark Theme" }) {
  const darkTheme = useSelector((state) => state.darkTheme);
  const dispatch = useDispatch();

  const handleChange = () => dispatch(toggleDarkTheme());

  return (
    <label className={className} style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
      <input
        type="checkbox"
        checked={darkTheme}
        onChange={handleChange}
        aria-label={label}
      />
      <span style={{ fontSize: 14 }}>{label}</span>
    </label>
  );
}

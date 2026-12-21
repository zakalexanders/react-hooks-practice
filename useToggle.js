import { useState } from "react";
export default function useToggle(init = false) {
  const [value, setValue] = useState(init);
  return [value, () => setValue((v) => !v)];
}

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export const breakpoints = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
};

/*interface Breakpoints {
    sm: string,
    md: string,
}

interface ScreensTypes {
    sm: string,
    md: string,
}

const breakpoints: Breakpoints = {
    sm: "400px",
    md: "768px",
}

const screens: ScreensTypes = {
   sm: `(min-width: ${breakpoints.sm})`,
   md: `(min-width: ${breakpoints.md})`
}

export {screens}*/
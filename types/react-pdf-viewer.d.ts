declare module '@react-pdf-viewer/core' {
  import type { ReactNode } from 'react';

  export interface RenderError {
    message?: string;
  }

  export interface WorkerProps {
    workerUrl: string;
    children?: ReactNode;
  }

  export interface ViewerProps {
    fileUrl: string;
    theme?: 'light' | 'dark';
    renderError?: (error: RenderError) => ReactNode;
    plugins?: any[];
  }

  export const Worker: React.ComponentType<WorkerProps>;
  export const Viewer: React.ComponentType<ViewerProps>;
}

declare module '@react-pdf-viewer/default-layout' {
  export const defaultLayoutPlugin: (...args: any[]) => any;
}


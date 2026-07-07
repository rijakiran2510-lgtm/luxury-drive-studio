import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("App error boundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
          <span className="text-xl font-semibold">
            Car<span className="text-gradient">Home</span>
          </span>
          <h1 className="font-serif-italic text-4xl text-gradient">Something went wrong</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            We hit an unexpected bump. Please refresh the page to continue exploring
            the collection.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-gradient-accent px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Refresh
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

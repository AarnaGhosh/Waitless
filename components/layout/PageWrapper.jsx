export default function PageWrapper({ className = "", children }) {
  return (
    <main className={`min-h-[calc(100vh-4rem)] w-full ${className}`}>
      {children}
    </main>
  );
}

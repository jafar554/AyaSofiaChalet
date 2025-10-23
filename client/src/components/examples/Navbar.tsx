import { ThemeProvider } from '../ThemeProvider';
import { Navbar } from '../Navbar';

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 px-6">
          <h1 className="text-4xl font-bold text-center">مثال على شريط التنقل</h1>
        </div>
      </div>
    </ThemeProvider>
  );
}

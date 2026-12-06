import './globals.css';
export const metadata = { title: 'Job Application Tracker', description: 'Track applications, tasks and interview progress.' };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}

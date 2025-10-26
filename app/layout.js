export const metadata = {
  title: 'Anime Video Generator',
  description: 'Create animated anime-style videos',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

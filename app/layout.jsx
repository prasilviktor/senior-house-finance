export const metadata = {
  title: 'SENIOR HOUSE — Financování péče',
  description: 'Pomůžeme vám zorientovat se v možnostech financování domácí i pobytové péče.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

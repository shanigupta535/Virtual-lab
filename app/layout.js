import './globals.css'

export const metadata = {
  title: 'DNA Sequencing Experiment | BioTech Virtual Lab',
  description: 'Simulate the Sanger sequencing method to determine the nucleotide sequence of a DNA sample.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
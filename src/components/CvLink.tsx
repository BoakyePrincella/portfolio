import { Download } from 'lucide-react'
import { cv } from '../data/profile'

/** Downloads the CV, or offers to request it when the file has not been added. */
export function CvLink({ className }: { className: string }) {
  if (!cv.available) {
    return (
      <a href={cv.requestHref} className={className}>
        Request CV
      </a>
    )
  }
  return (
    <a href={cv.href} download={cv.fileName} className={className}>
      <Download size={17} aria-hidden />
      Download CV
    </a>
  )
}

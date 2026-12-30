import { Download } from 'lucide-react'
import { cv } from '../data/profile'
import { SectionLink } from './SectionLink'

/** Downloads the CV, or offers to request it when the file has not been added. */
export function CvLink({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  if (!cv.available) {
    return (
      <SectionLink section="contact" topic="cv" className={className} onNavigate={onNavigate}>
        Request CV
      </SectionLink>
    )
  }
  return (
    <a href={cv.href} download={cv.fileName} className={className}>
      <Download size={17} aria-hidden />
      Download CV
    </a>
  )
}

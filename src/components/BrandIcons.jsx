import { Mail } from 'lucide-react'

const base = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true, focusable: false }

export const FacebookIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.800v2.200H8v3h2.700V21z" />
  </svg>
)
export const LinkedinIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5.100 8.800h3.100V19H5.100zM6.700 4a1.800 1.800 0 110 3.600 1.800 1.800 0 010-3.600zM10.100 8.800h3v1.400c.4-.8 1.500-1.700 3.100-1.700 3.200 0 3.800 2.100 3.800 4.800V19h-3.100v-5c0-1.200 0-2.700-1.700-2.700s-1.900 1.300-1.900 2.600V19h-3.100z" />
  </svg>
)
export const WhatsappIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3a9 9 0 00-7.700 13.600L3 21l4.500-1.200A9 9 0 1012 3zm0 1.800a7.200 7.200 0 11-3.700 13.400l-.3-.2-2.600.7.700-2.500-.2-.3A7.200 7.200 0 0112 4.800zm-2.700 3.300c-.2 0-.4.100-.6.300-.2.300-.8.800-.8 2s.8 2.300.9 2.500c.1.200 1.700 2.700 4.200 3.700 2 .8 2.500.6 2.900.6.500-.1 1.400-.6 1.600-1.200.2-.6.200-1.100.1-1.200l-.4-.2-1.500-.7c-.2-.1-.4-.1-.5.100l-.7.900c-.1.200-.3.200-.5.100-.9-.4-1.700-.9-2.400-1.700-.3-.4-.6-.8-.8-1.300-.1-.2 0-.3.100-.4l.4-.5c.1-.1.100-.3.200-.4 0-.1 0-.3 0-.4l-.7-1.700c-.1-.3-.3-.4-.5-.4z" />
  </svg>
)

const map = { facebook: FacebookIcon, linkedin: LinkedinIcon, whatsapp: WhatsappIcon, email: Mail }
export const SocialIcon = ({ name, ...props }) => {
  const Icon = map[name] || Mail
  return <Icon {...props} />
}
